// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('siteNav');

  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close menu after clicking a link (mobile)
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
});

// Contact form (sends via Web3Forms without leaving the page)
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');
  if (!form || !status) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = 'Sending...';
    status.className = 'form-status';
    status.textContent = '';

    // Extra recipients: each has its own Web3Forms access key (free plan = one email per key).
    var extraKeys = (form.getAttribute('data-extra-keys') || '')
      .split(',').map(function (k) { return k.trim(); }).filter(Boolean);
    extraKeys.forEach(function (key) {
      var copy = new FormData(form);
      copy.set('access_key', key);
      fetch(form.action, { method: 'POST', headers: { 'Accept': 'application/json' }, body: copy })
        .catch(function () { /* a failed copy shouldn't block the main send */ });
    });

    fetch(form.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data.success) {
          form.reset();
          status.className = 'form-status is-success';
          status.textContent = 'Thanks! Your message has been sent.';
        } else {
          throw new Error(data.message || 'Send failed');
        }
      })
      .catch(function () {
        status.className = 'form-status is-error';
        status.textContent = 'Sorry, something went wrong. Please try again in a moment.';
      })
      .finally(function () {
        button.disabled = false;
        button.textContent = 'Send message';
      });
  });
});
