/*
 * Temporary google.script.run compatibility bridge for the GitHub frontend.
 * Load api-config.js first, then this file. Calls are sent to POST /api/rpc.
 */
(function installStudyhallApiBridge() {
  'use strict';

  const apiBase = String(window.STUDYHALL_API_BASE || '').replace(/\/$/, '');

  function makeRunner(onSuccess, onFailure) {
    return new Proxy({}, {
      get(_target, property) {
        if (property === 'withSuccessHandler') {
          return callback => makeRunner(callback, onFailure);
        }
        if (property === 'withFailureHandler') {
          return callback => makeRunner(onSuccess, callback);
        }
        if (property === 'withUserObject') {
          return () => makeRunner(onSuccess, onFailure);
        }
        if (typeof property !== 'string') return undefined;

        return (...args) => {
          if (!apiBase) {
            const error = new Error('Set STUDYHALL_API_BASE in api-config.js before using the app.');
            if (typeof onFailure === 'function') return onFailure(error);
            throw error;
          }
          fetch(`${apiBase}/api/rpc`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ method: property, args })
          })
            .then(async response => {
              const result = await response.json();
              if (typeof onSuccess === 'function') onSuccess(result);
              else if (!response.ok) throw new Error(result.message || `API error ${response.status}`);
            })
            .catch(error => {
              if (typeof onFailure === 'function') onFailure(error);
              else console.error('Studyhall API request failed:', error);
            });
        };
      }
    });
  }

  window.google = window.google || {};
  window.google.script = window.google.script || {};
  Object.defineProperty(window.google.script, 'run', {
    configurable: true,
    get() { return makeRunner(null, null); }
  });
})();
