(function () {
  'use strict';
  var form = document.getElementById('private-post-form');
  if (!form) return;
  var input = document.getElementById('private-post-password');
  var status = document.getElementById('private-post-status');
  var payload = JSON.parse(document.getElementById('private-post-payload').textContent);
  var encoder = new TextEncoder();
  function bytes(base64) {
    return Uint8Array.from(atob(base64), function (c) { return c.charCodeAt(0); });
  }
  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    var button = form.querySelector('button');
    button.disabled = true;
    status.textContent = 'Unlocking…';
    try {
      if (!window.crypto || !window.crypto.subtle) {
        throw new Error('crypto-unavailable');
      }
      var password = encoder.encode(input.value);
      var digest = await window.crypto.subtle.digest('SHA-256', password);
      var hash = Array.from(new Uint8Array(digest), function (b) {
        return b.toString(16).padStart(2, '0');
      }).join('');
      if (hash !== payload.hash) throw new Error('wrong-password');
      var material = await window.crypto.subtle.importKey('raw', password, 'PBKDF2', false, ['deriveKey']);
      var key = await window.crypto.subtle.deriveKey({
        name: 'PBKDF2', salt: bytes(payload.salt), iterations: payload.iterations, hash: 'SHA-256'
      }, material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      var plaintext = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(payload.iv) }, key, bytes(payload.ciphertext));
      input.value = '';
      document.getElementById('private-post').innerHTML = new TextDecoder().decode(plaintext);
    } catch (error) {
      status.textContent = error.message === 'crypto-unavailable'
        ? 'Please open this page over HTTPS in a modern browser.'
        : 'Unable to unlock. Please check the password and try again.';
      input.value = '';
      input.focus();
    } finally {
      button.disabled = false;
    }
  });
}());
