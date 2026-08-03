// Mobile nav toggle
document.addEventListener('click', function (e) {
  var toggle = e.target.closest('.nav-toggle');
  if (toggle) {
    var links = document.querySelector('.nav-links');
    if (links) links.classList.toggle('open');
  }
});

// Contact form: submits to Web3Forms via AJAX so the visitor stays on the page.
var form = document.querySelector('#enquiry-form');
if (form) {
  var formLoadedAt = Date.now();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var el = form.querySelector('input[name="elapsed"]');
    if (!el) {
      el = document.createElement('input');
      el.type = 'hidden'; el.name = 'elapsed';
      form.appendChild(el);
    }
    el.value = String(Date.now() - formLoadedAt);
    var msg = document.querySelector('#form-msg');
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending\u2026';
    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    }).then(function (res) { return res.json(); }).then(function (data) {
      msg.style.display = 'block';
      if (data.success) {
        msg.textContent = 'Thank you, your enquiry has been sent. We\u2019ll be in touch shortly.';
        form.reset();
      } else {
        msg.textContent = 'Sorry, something went wrong. Please email info@dunnettgroup.com instead.';
      }
    }).catch(function () {
      msg.style.display = 'block';
      msg.textContent = 'Sorry, something went wrong. Please email info@dunnettgroup.com instead.';
    }).finally(function () {
      btn.disabled = false;
      btn.textContent = 'Send enquiry';
    });
  });
}
