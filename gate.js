/* eslint-disable no-var */
/* Gate page: online ordering and table reservations are coming soon.
   Always shows the coming-soon state. Never fetches or redirects. */
(function () {
  'use strict';

  var stateComingSoon = document.getElementById('state-coming-soon');
  var stateChecking   = document.getElementById('state-checking');
  var stateForwarding = document.getElementById('state-forwarding');
  var stateDown       = document.getElementById('state-down');
  var signEl          = document.querySelector('.shop-sign');

  [stateComingSoon, stateChecking, stateForwarding, stateDown].forEach(function (el) {
    if (el) el.classList.toggle('active', el === stateComingSoon);
  });

  if (signEl) {
    setTimeout(function () { signEl.classList.add('settled'); }, 100);
  }
})();
