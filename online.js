(function (global) {
  'use strict';

  const AniQuiz = (global.AniQuiz = global.AniQuiz || {});

  const MQTT_CDNS = [
    'https://cdn.jsdelivr.net/npm/mqtt@5/dist/mqtt.min.js',
    'https://unpkg.com/mqtt@5/dist/mqtt.min.js'
  ];

  const BROKERS = {
    E: { key: 'E', name: 'EMQX WSS', url: 'wss://broker.emqx.io:8084/mqtt' },
    H: { key: 'H', name: 'HiveMQ WSS', url: 'wss://broker.hivemq.com:8884/mqtt' }
  };

  const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const clientId = 'ab_' + Math.random().toString(36).slice(2, 10) + '_' + Date.now().toString(36).slice(-4);

  let mqttLoadPromise = null;
  let session = null;

  function loadScriptTag(url, timeoutMs) {
    return new Promise(function (resolve, reject) {
      const script = global.document.createElement('script');
      script.async = true;
      script.src = url;

      let settled = false;
      const timerId = global.setTimeout(function () {
        if (settled) return;
        settled = true;
        if (script.parentNode) script.parentNode.removeChild(script);
        reject(new Error('CDN script timeout: ' + url));
      }, timeoutMs || 8000);

      script.onload = function () {
        if (settled) return;
        settled = true;
        global.clearTimeout(timerId);
        if (global.mqtt && typeof global.mqtt.connect === 'function') {
          resolve(global.mqtt);
        } else {
          reject(new Error('MQTT global missing after script load'));
        }
      };

      script.onerror = function () {
        if (settled) return;
        settled = true;
        global.clearTimeout(timerId);
        if (script.parentNode) script.parentNode.removeChild(script);
        reject(new Error('CDN script failed: ' + url));
      };

      (global.document.head || global.document.body).appendChild(script);
    });
  }

  async function ensureMqttLoaded() {
    if (global.mqtt && typeof global.mqtt.connect === 'function') {
      return global.mqtt;
    }
    if (mqttLoadPromise) {
      return mqttLoadPromise;
    }

    mqttLoadPromise = (async function () {
      let lastErr = null;
      for (let i = 0; i < MQTT_CDNS.length; i++) {
        try {
          return await loadScriptTag(MQTT_CDNS[i], 8000);
        } catch (err) {
          lastErr = err;
        }
      }
      mqttLoadPromise = null;
      throw lastErr || new Error('ไม่สามารถโหลดไลบรารีออนไลน์ (MQTT.js) ได้');
    })();

    return mqttLoadPromise;
  }

  function generateRoomCode(brokerKey) {
    const prefix = BROKERS[brokerKey] ? brokerKey : 'E';
    let suffix = '';
    for (let i = 0; i < 5; i++) {
      suffix += CODE_CHARS.charAt(Math.floor(Math.random() * CODE_CHARS.length));
    }
    return prefix + suffix;
  }

  function normalizeRoomCode(raw) {
    const clean = String(raw || '')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .trim();
    if (/^[EH][A-Z0-9]{5}$/.test(clean)) {
      return clean;
    }
    return '';
  }

  function getTopicForRoom(roomCode, namespace) {
    const ns = namespace && /^[a-z0-9_-]+$/i.test(namespace) ? namespace : 'rooms';
    return 'anibeat/v1/' + ns + '/' + roomCode;
  }

  function connectToBroker(brokerKey, roomCode, onMessage, onStatus, namespace) {
    const broker = BROKERS[brokerKey];
    if (!broker) {
      return Promise.reject(new Error('ไม่พบข้อมูลเซิร์ฟเวอร์ห้องนี้'));
    }

    const topic = getTopicForRoom(roomCode, namespace);

    return new Promise(function (resolve, reject) {
      let settled = false;
      const client = global.mqtt.connect(broker.url, {
        clientId: clientId,
        clean: true,
        connectTimeout: 5500,
        reconnectPeriod: 2500,
        keepalive: 30
      });

      const connectGuard = global.setTimeout(function () {
        if (settled) return;
        settled = true;
        try {
          client.end(true);
        } catch (_err) {
          // ignore
        }
        reject(new Error('เชื่อมต่อ ' + broker.name + ' เกินเวลา'));
      }, 6000);

      client.on('connect', function () {
        if (!settled) {
          client.subscribe(topic, { qos: 1 }, function (err) {
            if (settled) return;
            global.clearTimeout(connectGuard);
            if (err) {
              settled = true;
              try {
                client.end(true);
              } catch (_e) {
                // ignore
              }
              reject(err);
              return;
            }
            settled = true;
            if (typeof onStatus === 'function') onStatus('connected', broker.name);
            resolve({ client: client, topic: topic, broker: broker });
          });
        } else {
          client.subscribe(topic, { qos: 1 }, function () {});
          if (typeof onStatus === 'function') onStatus('reconnected', broker.name);
        }
      });

      client.on('reconnect', function () {
        if (settled && typeof onStatus === 'function') {
          onStatus('reconnecting', broker.name);
        }
      });

      client.on('offline', function () {
        if (settled && typeof onStatus === 'function') {
          onStatus('offline', broker.name);
        }
      });

      client.on('error', function (err) {
        if (!settled) {
          settled = true;
          global.clearTimeout(connectGuard);
          try {
            client.end(true);
          } catch (_e) {
            // ignore
          }
          reject(err || new Error('เชื่อมต่อไม่สำเร็จ'));
        }
      });

      client.on('message', function (recvTopic, payloadBuf) {
        if (recvTopic !== topic) return;
        try {
          const text = typeof payloadBuf === 'string' ? payloadBuf : payloadBuf.toString();
          const data = JSON.parse(text);
          if (!data || data.senderId === clientId) return;
          if (typeof onMessage === 'function') {
            onMessage(data);
          }
        } catch (_err) {
          // Ignore malformed message
        }
      });
    });
  }

  function startHeartbeat(activeSession) {
    if (activeSession.heartbeatTimerId !== null) {
      global.clearInterval(activeSession.heartbeatTimerId);
    }
    activeSession.heartbeatTimerId = global.setInterval(function () {
      if (!session || session !== activeSession) return;
      publish({ type: 'PING' }, 0);
    }, 5000);
  }

  function disconnect(sendLeave) {
    if (!session) return;
    const oldSession = session;
    session = null;

    if (oldSession.heartbeatTimerId !== null) {
      global.clearInterval(oldSession.heartbeatTimerId);
      oldSession.heartbeatTimerId = null;
    }

    const client = oldSession.client;
    if (!client) return;

    const closeClient = function () {
      try {
        client.end(true);
      } catch (_err) {
        // ignore
      }
    };

    if (sendLeave !== false && client.connected) {
      const leavePacket = JSON.stringify({
        type: oldSession.isHost ? 'HOST_LEFT' : 'LEAVE',
        senderId: clientId,
        ts: Date.now()
      });
      try {
        client.publish(oldSession.topic, leavePacket, { qos: 1 }, function () {
          closeClient();
        });
        global.setTimeout(closeClient, 180);
        return;
      } catch (_err) {
        closeClient();
        return;
      }
    }

    closeClient();
  }

  function publish(payload, qos) {
    if (!session || !session.client) return false;
    const packet = Object.assign({}, payload, {
      senderId: clientId,
      ts: Date.now()
    });
    try {
      session.client.publish(session.topic, JSON.stringify(packet), {
        qos: qos === 0 ? 0 : 1
      });
      return true;
    } catch (_err) {
      return false;
    }
  }

  async function createRoom(playerName, handlers) {
    disconnect(false);
    await ensureMqttLoaded();

    const h = handlers || {};
    const order = ['E', 'H'];
    let lastErr = null;

    for (let i = 0; i < order.length; i++) {
      const brokerKey = order[i];
      const roomCode = generateRoomCode(brokerKey);
      try {
        const conn = await connectToBroker(brokerKey, roomCode, h.onMessage, h.onStatus, h.namespace);
        session = {
          isHost: true,
          roomCode: roomCode,
          brokerKey: brokerKey,
          brokerName: conn.broker.name,
          namespace: h.namespace || 'rooms',
          topic: conn.topic,
          client: conn.client,
          playerName: String(playerName || 'Host'),
          heartbeatTimerId: null
        };
        startHeartbeat(session);
        return {
          roomCode: roomCode,
          brokerName: conn.broker.name,
          clientId: clientId
        };
      } catch (err) {
        lastErr = err;
      }
    }

    throw lastErr || new Error('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ห้องออนไลน์ได้');
  }

  async function joinRoom(rawCode, playerName, handlers) {
    disconnect(false);
    const code = normalizeRoomCode(rawCode);
    if (!code) {
      throw new Error('รหัสห้องต้องมี 6 ตัวอักษร (ขึ้นต้นด้วย E หรือ H)');
    }

    await ensureMqttLoaded();

    const h = handlers || {};
    const brokerKey = code.charAt(0);
    let handshakeResolved = false;
    let resolveHandshake = null;
    let rejectHandshake = null;
    const earlyQueue = [];

    const conn = await connectToBroker(
      brokerKey,
      code,
      function (msg) {
        if (!handshakeResolved) {
          if (msg.type === 'ROOM_STATE') {
            handshakeResolved = true;
            earlyQueue.push(msg);
            if (resolveHandshake) resolveHandshake(msg);
            return;
          }
          if (msg.type === 'JOIN_REJECTED' && msg.targetId === clientId) {
            handshakeResolved = true;
            if (rejectHandshake) {
              rejectHandshake(new Error(msg.reason || 'ไม่สามารถเข้าห้องนี้ได้'));
            }
            return;
          }
          earlyQueue.push(msg);
          return;
        }
        if (typeof h.onMessage === 'function') {
          h.onMessage(msg);
        }
      },
      h.onStatus,
      h.namespace
    );

    session = {
      isHost: false,
      roomCode: code,
      brokerKey: brokerKey,
      brokerName: conn.broker.name,
      namespace: h.namespace || 'rooms',
      topic: conn.topic,
      client: conn.client,
      playerName: String(playerName || 'ผู้เล่น'),
      heartbeatTimerId: null
    };

    try {
      await new Promise(function (resolve, reject) {
        resolveHandshake = resolve;
        rejectHandshake = reject;

        const sendReq = function () {
          publish({ type: 'JOIN_REQ', name: session.playerName }, 1);
        };
        sendReq();

        const retryTimer = global.setInterval(function () {
          if (handshakeResolved || !session) {
            global.clearInterval(retryTimer);
            return;
          }
          sendReq();
        }, 1200);

        const timeoutTimer = global.setTimeout(function () {
          global.clearInterval(retryTimer);
          if (!handshakeResolved) {
            handshakeResolved = true;
            reject(new Error('ไม่พบห้อง ' + code + ' หรือหัวหน้าห้องปิดห้องไปแล้ว'));
          }
        }, 6500);

        const origResolve = resolveHandshake;
        const origReject = rejectHandshake;
        resolveHandshake = function (val) {
          global.clearInterval(retryTimer);
          global.clearTimeout(timeoutTimer);
          origResolve(val);
        };
        rejectHandshake = function (err) {
          global.clearInterval(retryTimer);
          global.clearTimeout(timeoutTimer);
          origReject(err);
        };
      });
    } catch (err) {
      disconnect(false);
      throw err;
    }

    startHeartbeat(session);
    if (typeof h.onMessage === 'function') {
      while (earlyQueue.length > 0) {
        h.onMessage(earlyQueue.shift());
      }
    }

    return {
      roomCode: code,
      brokerName: conn.broker.name,
      clientId: clientId
    };
  }

  function getClientId() {
    return clientId;
  }

  function getSessionInfo() {
    if (!session) return null;
    return {
      isHost: session.isHost,
      roomCode: session.roomCode,
      brokerName: session.brokerName,
      clientId: clientId
    };
  }

  global.addEventListener('beforeunload', function () {
    if (session) {
      disconnect(true);
    }
  });

  AniQuiz.Online = {
    BROKERS: BROKERS,
    ensureMqttLoaded: ensureMqttLoaded,
    normalizeRoomCode: normalizeRoomCode,
    createRoom: createRoom,
    joinRoom: joinRoom,
    publish: publish,
    disconnect: disconnect,
    getClientId: getClientId,
    getSessionInfo: getSessionInfo
  };
})(window);
