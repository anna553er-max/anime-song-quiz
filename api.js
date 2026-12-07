(function (global) {
  'use strict';

  const AniQuiz = (global.AniQuiz = global.AniQuiz || {});

  const cache = new Map();
  const inFlight = new Map();

  let jsonpCounter = 0;
  let lastRequestAt = 0;
  let queueTail = Promise.resolve();
  let lastWorkingProvider = 'ready';

  const BAD_TERMS = [
    'karaoke',
    'instrumental',
    'off vocal',
    'piano',
    '8-bit',
    '8bit',
    'music box',
    'musicbox',
    'orgel',
    'tribute',
    'lofi',
    'lo-fi',
    'remix',
    'acoustic',
    'cover',
    'ringtone',
    'orchestra',
    'synthesizer',
    'made famous',
    'originally performed'
  ];

  function enqueueRequest(fn) {
    const run = queueTail.then(function () {
      const now = Date.now();
      const waitMs = Math.max(0, 420 - (now - lastRequestAt));
      return new Promise(function (resolve) {
        global.setTimeout(resolve, waitMs);
      }).then(function () {
        lastRequestAt = Date.now();
        return fn();
      });
    });

    queueTail = run.catch(function () {});
    return run;
  }

  function jsonpRequest(baseUrl, callbackParam, timeoutMs) {
    const waitLimit = timeoutMs || 8500;
    return new Promise(function (resolve, reject) {
      const cbName = '__aniQuizJsonp_' + ++jsonpCounter + '_' + Date.now();
      const separator = baseUrl.indexOf('?') === -1 ? '?' : '&';
      const fullUrl = baseUrl + separator + encodeURIComponent(callbackParam || 'callback') + '=' + cbName;

      const script = global.document.createElement('script');
      script.async = true;
      script.src = fullUrl;

      let settled = false;
      let timerId = null;

      function cleanup() {
        if (timerId !== null) {
          global.clearTimeout(timerId);
          timerId = null;
        }
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
        // Replace with no-op so late arriving responses never throw ReferenceError
        global[cbName] = function () {};
        global.setTimeout(function () {
          try {
            delete global[cbName];
          } catch (_err) {
            global[cbName] = undefined;
          }
        }, 12000);
      }

      global[cbName] = function (data) {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(data);
      };

      script.onerror = function () {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('JSONP script load error'));
      };

      timerId = global.setTimeout(function () {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('JSONP request timed out'));
      }, waitLimit);

      (global.document.head || global.document.body).appendChild(script);
    });
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFKC')
      .trim();
  }

  function upgradeItunesArtwork(url) {
    if (!url) return '';
    return String(url).replace(/\/\d+x\d+bb\./, '/300x300bb.');
  }

  function scoreCandidate(candidate, songMeta) {
    if (!candidate || !candidate.previewUrl) return -Infinity;

    const trackNorm = normalizeText(candidate.trackName);
    const artistNorm = normalizeText(candidate.artistName);
    const combined = trackNorm + ' ' + artistNorm;

    let score = 0;

    for (let i = 0; i < BAD_TERMS.length; i++) {
      if (combined.indexOf(BAD_TERMS[i]) !== -1) {
        score -= 80;
      }
    }

    const expectedArtists = songMeta.matchArtist || [];
    for (let i = 0; i < expectedArtists.length; i++) {
      const token = normalizeText(expectedArtists[i]);
      if (token && artistNorm.indexOf(token) !== -1) {
        score += 55;
        break;
      }
    }

    const expectedTitles = songMeta.matchTitle || [];
    for (let i = 0; i < expectedTitles.length; i++) {
      const token = normalizeText(expectedTitles[i]);
      if (token && trackNorm.indexOf(token) !== -1) {
        score += 45;
        break;
      }
    }

    if (
      trackNorm.indexOf('tv size') === -1 &&
      trackNorm.indexOf('short ver') === -1 &&
      trackNorm.indexOf('tv edit') === -1
    ) {
      score += 8;
    }

    return score;
  }

  function normalizeItunesItems(items, sourceLabel) {
    if (!Array.isArray(items)) return [];
    return items
      .filter(function (item) {
        return item && item.previewUrl;
      })
      .map(function (item) {
        return {
          previewUrl: item.previewUrl,
          artworkUrl: upgradeItunesArtwork(item.artworkUrl100 || item.artworkUrl60 || ''),
          trackName: item.trackName || '',
          artistName: item.artistName || '',
          storeUrl: item.trackViewUrl || item.collectionViewUrl || '',
          source: sourceLabel
        };
      });
  }

  function normalizeDeezerItems(items) {
    if (!Array.isArray(items)) return [];
    return items
      .filter(function (item) {
        return item && item.preview;
      })
      .map(function (item) {
        return {
          previewUrl: item.preview,
          artworkUrl: (item.album && (item.album.cover_medium || item.album.cover_big || item.album.cover)) || '',
          trackName: item.title || '',
          artistName: (item.artist && item.artist.name) || '',
          storeUrl: item.link || '',
          source: 'Deezer'
        };
      });
  }

  function pickBestFromList(candidates, songMeta) {
    let best = null;
    let bestScore = -Infinity;
    for (let i = 0; i < candidates.length; i++) {
      const s = scoreCandidate(candidates[i], songMeta);
      if (s > bestScore) {
        bestScore = s;
        best = candidates[i];
      }
    }
    return { candidate: best, score: bestScore };
  }

  async function queryProvider(provider, songMeta) {
    const q = encodeURIComponent(songMeta.searchQuery || (songMeta.artist + ' ' + songMeta.songTitle));
    if (provider === 'itunes-jp') {
      const url =
        'https://itunes.apple.com/search?term=' +
        q +
        '&media=music&entity=song&limit=10&country=JP';
      const data = await enqueueRequest(function () {
        return jsonpRequest(url, 'callback', 8500);
      });
      return normalizeItunesItems(data && data.results, 'iTunes JP');
    }

    if (provider === 'itunes-us') {
      const url =
        'https://itunes.apple.com/search?term=' +
        q +
        '&media=music&entity=song&limit=10&country=US';
      const data = await enqueueRequest(function () {
        return jsonpRequest(url, 'callback', 8500);
      });
      return normalizeItunesItems(data && data.results, 'iTunes US');
    }

    if (provider === 'deezer') {
      const url = 'https://api.deezer.com/search?q=' + q + '&limit=10&output=jsonp';
      const data = await enqueueRequest(function () {
        return jsonpRequest(url, 'callback', 8500);
      });
      return normalizeDeezerItems(data && data.data);
    }

    return [];
  }

  async function fetchSongPreview(songMeta) {
    if (!songMeta || !songMeta.id) {
      throw new Error('Invalid song metadata');
    }

    if (cache.has(songMeta.id)) {
      return cache.get(songMeta.id);
    }

    if (inFlight.has(songMeta.id)) {
      return inFlight.get(songMeta.id);
    }

    const promise = (async function () {
      const providers = ['itunes-jp', 'itunes-us', 'deezer'];
      let fallbackBest = null;
      let fallbackBestScore = -Infinity;
      let lastErr = null;

      for (let i = 0; i < providers.length; i++) {
        const provider = providers[i];
        try {
          const candidates = await queryProvider(provider, songMeta);
          if (candidates.length > 0) {
            const evaluated = pickBestFromList(candidates, songMeta);
            if (evaluated.candidate && evaluated.score >= 15) {
              cache.set(songMeta.id, evaluated.candidate);
              lastWorkingProvider = evaluated.candidate.source;
              return evaluated.candidate;
            }
            if (evaluated.candidate && evaluated.score > fallbackBestScore) {
              fallbackBest = evaluated.candidate;
              fallbackBestScore = evaluated.score;
            }
          }
        } catch (err) {
          lastErr = err;
        }
      }

      if (fallbackBest && fallbackBest.previewUrl) {
        cache.set(songMeta.id, fallbackBest);
        lastWorkingProvider = fallbackBest.source;
        return fallbackBest;
      }

      lastWorkingProvider = 'offline';
      throw lastErr || new Error('No 30s audio preview found for ' + songMeta.songTitle);
    })();

    inFlight.set(songMeta.id, promise);

    try {
      return await promise;
    } finally {
      inFlight.delete(songMeta.id);
    }
  }

  function prefetchSong(songMeta) {
    if (!songMeta || !songMeta.id || cache.has(songMeta.id) || inFlight.has(songMeta.id)) {
      return;
    }
    fetchSongPreview(songMeta).catch(function () {});
  }

  function getCachedPreview(songId) {
    return cache.get(songId) || null;
  }

  function getProviderStatus() {
    return lastWorkingProvider;
  }

  // ==================== ANIME POSTER ENGINE ====================
  const POSTER_STORAGE_KEY = 'aniquiz_anime_posters_v2';
  const posterCache = new Map();
  const posterInFlight = new Map();
  const preloadedUrls = new Set();
  let posterQueueTail = Promise.resolve();
  let lastPosterRequestAt = 0;
  let anilistBlockedUntil = 0;
  let persistTimerId = null;

  (function hydratePosterCache() {
    try {
      const raw = global.localStorage.getItem(POSTER_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        Object.keys(parsed).forEach(function (k) {
          const item = parsed[k];
          if (item && item.url) {
            posterCache.set(k, { url: String(item.url), color: item.color ? String(item.color) : '' });
          }
        });
      }
    } catch (_err) {
      // ignore storage errors
    }
  })();

  function preloadImage(url) {
    if (!url || typeof url !== 'string' || typeof global.Image !== 'function') return;
    if (preloadedUrls.has(url)) return;
    if (preloadedUrls.size > 800) {
      preloadedUrls.clear();
    }
    preloadedUrls.add(url);
    try {
      const img = new global.Image();
      img.referrerPolicy = 'no-referrer';
      img.decoding = 'async';
      img.src = url;
    } catch (_err) {
      // ignore preload failures
    }
  }

  function persistPosterCache() {
    if (persistTimerId !== null) {
      global.clearTimeout(persistTimerId);
      persistTimerId = null;
    }
    try {
      const entries = Array.from(posterCache.entries());
      const trimmed = entries.length > 1500 ? entries.slice(entries.length - 1500) : entries;
      const obj = {};
      for (let i = 0; i < trimmed.length; i++) {
        obj[trimmed[i][0]] = trimmed[i][1];
      }
      global.localStorage.setItem(POSTER_STORAGE_KEY, JSON.stringify(obj));
    } catch (_err) {
      // ignore storage quota errors
    }
  }

  function schedulePersistPosterCache() {
    if (persistTimerId !== null) return;
    persistTimerId = global.setTimeout(persistPosterCache, 600);
  }

  if (typeof global.addEventListener === 'function') {
    global.addEventListener('pagehide', persistPosterCache);
  }

  function cleanAnimeTitleForSearch(animeEn) {
    return String(animeEn || '')
      .replace(/:\s*[^:]*\bArc\b/gi, '')
      .replace(/:\s*(?:The Final Season|The Final Chapters|The Final|Final Series|Second Season|Third Season|Fourth Season|To The Top|Hidden Inventory|Entertainment District|Swordsmith Village|Mugen Train|Hashira Training|Shibuya Incident|Battle Tendency|Stardust Crusaders|Diamond Is Unbreakable|Golden Wind|Stone Ocean|Thousand-Year Blood War|War of Underworld|Christmas Showdown|Ultra Romantic|-Ultra Romantic-|-Starting Life in Another World-|-My Ordinary Life-)\b/gi, '')
      .replace(/\b(?:2nd|3rd|4th|5th)\s+Season\b/gi, '')
      .replace(/\b(?:Season|Part|Cour)\s*\d+\b/gi, '')
      .replace(/\s*\(\d{4}\)/g, '')
      .replace(/\s*[∬]/g, '')
      .replace(/\s+(?:II|III|IV)\s*$/g, '')
      .replace(/\s+S\d+\s*$/i, '')
      .replace(/[:\-–]+\s*$/, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function savePosterToCache(animeEn, posterObj) {
    const key = normalizeText(animeEn);
    if (!key || !posterObj || !posterObj.url) return;
    const entry = {
      url: String(posterObj.url),
      color: posterObj.color ? String(posterObj.color) : ''
    };
    posterCache.set(key, entry);

    const cleanedKey = normalizeText(cleanAnimeTitleForSearch(animeEn));
    if (cleanedKey && cleanedKey !== key && !posterCache.has(cleanedKey)) {
      posterCache.set(cleanedKey, entry);
    }

    schedulePersistPosterCache();
  }

  function getCachedAnimePoster(animeEn) {
    const key = normalizeText(animeEn);
    if (!key) return null;
    if (posterCache.has(key)) {
      return posterCache.get(key);
    }
    const cleanedKey = normalizeText(cleanAnimeTitleForSearch(animeEn));
    if (cleanedKey && cleanedKey !== key && posterCache.has(cleanedKey)) {
      return posterCache.get(cleanedKey);
    }
    return null;
  }

  function primePosterCache(animeEn, posterObj) {
    if (!animeEn || !posterObj || !posterObj.url) return;
    savePosterToCache(animeEn, posterObj);
    preloadImage(posterObj.url);
  }

  function enqueuePosterRequest(fn) {
    const run = posterQueueTail.then(function () {
      const now = Date.now();
      const waitMs = Math.max(0, 240 - (now - lastPosterRequestAt));
      return new Promise(function (resolve) {
        global.setTimeout(resolve, waitMs);
      }).then(function () {
        lastPosterRequestAt = Date.now();
        return fn();
      });
    });

    posterQueueTail = run.catch(function () {});
    return run;
  }

  async function fetchJsonWithTimeout(url, options, timeoutMs) {
    const limit = timeoutMs || 5000;
    const hasAbort = typeof global.AbortController === 'function';
    const controller = hasAbort ? new global.AbortController() : null;
    const timerId = controller
      ? global.setTimeout(function () {
          controller.abort();
        }, limit)
      : null;

    try {
      const fetchOpts = Object.assign(
        {
          mode: 'cors',
          credentials: 'omit'
        },
        options || {},
        controller ? { signal: controller.signal } : {}
      );
      const res = await global.fetch(url, fetchOpts);
      if (res.status === 429) {
        const err = new Error('HTTP 429 rate limited');
        err.status = 429;
        throw err;
      }
      if (!res.ok) {
        const err = new Error('HTTP ' + res.status);
        err.status = res.status;
        throw err;
      }
      return await res.json();
    } finally {
      if (timerId !== null) {
        global.clearTimeout(timerId);
      }
    }
  }

  function raceFirstHit(promises) {
    if (!Array.isArray(promises) || promises.length === 0) {
      return Promise.resolve(null);
    }
    return new Promise(function (resolve) {
      let pending = promises.length;
      let done = false;
      function finishOne(hit) {
        if (done) return;
        if (hit && hit.url) {
          done = true;
          resolve(hit);
          return;
        }
        pending -= 1;
        if (pending <= 0) {
          done = true;
          resolve(null);
        }
      }
      for (let i = 0; i < promises.length; i++) {
        Promise.resolve(promises[i]).then(finishOne, function () {
          finishOne(null);
        });
      }
    });
  }

  async function queryAniListChunk(queries, queryToNames, results) {
    const varDecls = [];
    const fields = [];
    const variables = {};

    for (let i = 0; i < queries.length; i++) {
      varDecls.push('$q' + i + ': String');
      fields.push(
        'a' +
          i +
          ': Page(page: 1, perPage: 1) { media(search: $q' +
          i +
          ', type: ANIME, sort: SEARCH_MATCH) { coverImage { large medium extraLarge color } } }'
      );
      variables['q' + i] = queries[i];
    }

    const query = 'query (' + varDecls.join(', ') + ') { ' + fields.join(' ') + ' }';

    try {
      const json = await fetchJsonWithTimeout(
        'https://graphql.anilist.co',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({ query: query, variables: variables })
        },
        4500
      );

      const data = json && json.data;
      if (data && typeof data === 'object') {
        for (let i = 0; i < queries.length; i++) {
          const pageObj = data['a' + i];
          const mediaList = pageObj && Array.isArray(pageObj.media) ? pageObj.media : [];
          const media = mediaList[0];
          const cover = media && media.coverImage;
          const url = cover && (cover.large || cover.medium || cover.extraLarge);
          if (url) {
            const posterObj = { url: url, color: cover.color || '' };
            const mappedNames = queryToNames.get(queries[i]) || [queries[i]];
            for (let j = 0; j < mappedNames.length; j++) {
              savePosterToCache(mappedNames[j], posterObj);
              results.set(mappedNames[j], posterObj);
            }
          }
        }
      }
    } catch (_err) {
      // Back off AniList for 45s on CORS/429/network failures (never triggered on empty Page results)
      anilistBlockedUntil = Date.now() + 45000;
    }
  }

  async function queryAniListBatch(names) {
    const results = new Map();
    if (!names.length || Date.now() < anilistBlockedUntil) {
      return results;
    }

    const queryToNames = new Map();
    const uniqueQueries = [];

    for (let i = 0; i < names.length; i++) {
      const origName = names[i];
      const qStr = cleanAnimeTitleForSearch(origName) || origName;
      if (!qStr) continue;
      if (!queryToNames.has(qStr)) {
        queryToNames.set(qStr, []);
        uniqueQueries.push(qStr);
      }
      queryToNames.get(qStr).push(origName);
    }

    const CHUNK_SIZE = 12;
    const chunks = [];
    for (let i = 0; i < uniqueQueries.length; i += CHUNK_SIZE) {
      chunks.push(uniqueQueries.slice(i, i + CHUNK_SIZE));
    }

    await Promise.all(
      chunks.map(function (chunk) {
        return queryAniListChunk(chunk, queryToNames, results);
      })
    );

    return results;
  }

  async function queryJikanSingle(searchTerm) {
    const url =
      'https://api.jikan.moe/v4/anime?q=' +
      encodeURIComponent(searchTerm) +
      '&limit=1&sfw=true';

    const json = await enqueuePosterRequest(function () {
      return fetchJsonWithTimeout(url, { method: 'GET' }, 3800);
    });

    const first = json && Array.isArray(json.data) && json.data[0];
    const imgs = first && first.images;
    const imgUrl =
      (imgs && imgs.webp && (imgs.webp.image_url || imgs.webp.large_image_url || imgs.webp.small_image_url)) ||
      (imgs && imgs.jpg && (imgs.jpg.image_url || imgs.jpg.large_image_url || imgs.jpg.small_image_url)) ||
      '';

    return imgUrl ? { url: imgUrl, color: '' } : null;
  }

  async function queryKitsuSingle(searchTerm) {
    const url =
      'https://kitsu.io/api/edge/anime?filter[text]=' +
      encodeURIComponent(searchTerm) +
      '&page[limit]=1';

    const json = await fetchJsonWithTimeout(url, { method: 'GET' }, 3800);
    const first = json && Array.isArray(json.data) && json.data[0];
    const posterImg = first && first.attributes && first.attributes.posterImage;
    const imgUrl =
      (posterImg && (posterImg.small || posterImg.medium || posterImg.tiny || posterImg.large)) || '';

    return imgUrl ? { url: imgUrl, color: '' } : null;
  }

  async function resolvePosterViaRestFallback(animeEn) {
    const key = normalizeText(animeEn);
    if (!key) return null;

    const cached = getCachedAnimePoster(animeEn);
    if (cached) return cached;

    if (posterInFlight.has(key)) {
      return posterInFlight.get(key);
    }

    const promise = (async function () {
      const cleaned = cleanAnimeTitleForSearch(animeEn);
      const primaryQuery = cleaned || animeEn;

      // Race Kitsu + Jikan in parallel on primary cleaned query
      let hit = await raceFirstHit([queryKitsuSingle(primaryQuery), queryJikanSingle(primaryQuery)]);

      // Fallback race with raw title only if cleaned query missed and differed
      if (!hit && animeEn !== primaryQuery) {
        hit = await raceFirstHit([queryKitsuSingle(animeEn), queryJikanSingle(animeEn)]);
      }

      if (hit && hit.url) {
        savePosterToCache(animeEn, hit);
        return hit;
      }

      return null;
    })();

    posterInFlight.set(key, promise);
    try {
      return await promise;
    } finally {
      posterInFlight.delete(key);
    }
  }

  async function fetchAnimePoster(animeEn) {
    if (!animeEn) return null;
    const cached = getCachedAnimePoster(animeEn);
    if (cached) return cached;

    const batch = await queryAniListBatch([animeEn]);
    if (batch.has(animeEn)) {
      return batch.get(animeEn);
    }

    return resolvePosterViaRestFallback(animeEn);
  }

  async function fetchAnimePosters(animeNames, onEachResolved) {
    if (!Array.isArray(animeNames) || animeNames.length === 0) return new Map();

    const uniqueNames = [];
    const seenKeys = new Set();
    const resultMap = new Map();

    for (let i = 0; i < animeNames.length; i++) {
      const name = String(animeNames[i] || '').trim();
      const key = normalizeText(name);
      if (!name || !key || seenKeys.has(key)) continue;
      seenKeys.add(key);

      const cached = getCachedAnimePoster(name);
      if (cached) {
        resultMap.set(name, cached);
        if (typeof onEachResolved === 'function') {
          onEachResolved(name, cached);
        }
      } else {
        uniqueNames.push(name);
      }
    }

    if (uniqueNames.length === 0) {
      return resultMap;
    }

    // Tier 1: Batched AniList GraphQL via Page(page: 1, perPage: 1) (immune to 404 batch-poisoning)
    const aniHits = await queryAniListBatch(uniqueNames);
    const remaining = [];
    for (let i = 0; i < uniqueNames.length; i++) {
      const name = uniqueNames[i];
      if (aniHits.has(name)) {
        const hit = aniHits.get(name);
        resultMap.set(name, hit);
        if (typeof onEachResolved === 'function') {
          onEachResolved(name, hit);
        }
      } else {
        remaining.push(name);
      }
    }

    // Tier 2 & 3: Parallel Kitsu/Jikan race for any remaining misses
    if (remaining.length > 0) {
      await Promise.all(
        remaining.map(async function (name) {
          const hit = await resolvePosterViaRestFallback(name);
          if (hit) {
            resultMap.set(name, hit);
            if (typeof onEachResolved === 'function') {
              onEachResolved(name, hit);
            }
          }
        })
      );
    }

    return resultMap;
  }

  function prefetchAnimePosters(animeNames) {
    if (!Array.isArray(animeNames) || animeNames.length === 0) return;

    const uncached = [];
    const seenKeys = new Set();

    for (let i = 0; i < animeNames.length; i++) {
      const name = String(animeNames[i] || '').trim();
      const key = normalizeText(name);
      if (!name || !key || seenKeys.has(key)) continue;
      seenKeys.add(key);

      const cached = getCachedAnimePoster(name);
      if (cached && cached.url) {
        preloadImage(cached.url);
      } else if (uncached.length < 12) {
        uncached.push(name);
      }
    }

    if (uncached.length === 0) return;

    fetchAnimePosters(uncached, function (_name, hit) {
      if (hit && hit.url) {
        preloadImage(hit.url);
      }
    }).catch(function () {});
  }

  AniQuiz.API = {
    jsonpRequest: jsonpRequest,
    scoreCandidate: scoreCandidate,
    fetchSongPreview: fetchSongPreview,
    prefetchSong: prefetchSong,
    getCachedPreview: getCachedPreview,
    getProviderStatus: getProviderStatus,
    getCachedAnimePoster: getCachedAnimePoster,
    fetchAnimePoster: fetchAnimePoster,
    fetchAnimePosters: fetchAnimePosters,
    preloadImage: preloadImage,
    primePosterCache: primePosterCache,
    prefetchAnimePosters: prefetchAnimePosters
  };
})(window);
