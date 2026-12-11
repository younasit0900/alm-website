(function () {
  var KEY = 'alm-lang';
  var html = document.documentElement;

  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  function setLang(lang) {
    var en = lang === 'en';
    html.lang = en ? 'en' : 'ar';
    html.dir = en ? 'ltr' : 'rtl';
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (el.dataset.ar === undefined) el.dataset.ar = el.innerHTML;
      el.innerHTML = en ? el.dataset.en : el.dataset.ar;
    });
    document.querySelectorAll('[data-en-ph]').forEach(function (el) {
      if (el.dataset.arPh === undefined) el.dataset.arPh = el.placeholder;
      el.placeholder = en ? el.dataset.enPh : el.dataset.arPh;
    });
    var t = document.querySelector('meta[name="title-en"]');
    if (t) {
      if (!html.dataset.arTitle) html.dataset.arTitle = document.title;
      document.title = en ? t.content : html.dataset.arTitle;
    }
    var b = document.getElementById('langBtn');
    if (b) b.textContent = en ? 'العربية' : 'English';
    store(KEY, lang);
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (read(KEY) === 'en') setLang('en');
    var lb = document.getElementById('langBtn');
    if (lb) lb.addEventListener('click', function () { setLang(html.lang === 'en' ? 'ar' : 'en'); });

    var burger = document.getElementById('burger'), nav = document.getElementById('nav');
    if (burger) burger.addEventListener('click', function () { nav.classList.toggle('open'); });

    // photo slots: show a styled placeholder until a real photo is added
    document.querySelectorAll('.ph img').forEach(function (img) {
      function fail() { img.closest('.ph').classList.add('empty'); img.remove(); }
      if (img.complete && img.naturalWidth === 0) fail(); else img.addEventListener('error', fail);
    });

    // home: change the background with the section in view
    var stage = document.querySelector('.bgstage');
    if (stage) {
      var bgs = stage.querySelectorAll('.bg'), secs = document.querySelectorAll('[data-bg]'), cur = 0, ticking = false;
      function pick() {
        ticking = false;
        var mid = window.innerHeight / 2, idx = cur;
        secs.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom >= mid) idx = +s.dataset.bg; });
        if (idx !== cur && bgs[idx]) { bgs[cur].classList.remove('on'); bgs[idx].classList.add('on'); cur = idx; }
      }
      window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(pick); } }, { passive: true });
      pick();
    }

    // reveal on scroll
    var els = document.querySelectorAll('.rv');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { threshold: 0.12 });
      els.forEach(function (el) { io.observe(el); });
    } else els.forEach(function (el) { el.classList.add('in'); });

    // contact form -> WhatsApp message
    var f = document.getElementById('contactForm');
    if (f) f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var en = html.lang === 'en';
      var name = f.name.value.trim(), phone = f.phone.value.trim(), type = f.type.value, msg = f.message.value.trim();
      var err = document.getElementById('formErr');
      if (!name || !phone || !msg) {
        err.textContent = en ? 'Please fill in your name, phone and message.' : 'يرجى كتابة الاسم ورقم الجوال والرسالة.';
        return;
      }
      err.textContent = '';
      var text = (en ? 'Hello ا ل م,\n' : 'السلام عليكم ا ل م،\n') +
        (en ? 'Name: ' : 'الاسم: ') + name + '\n' +
        (en ? 'Phone: ' : 'الجوال: ') + phone + '\n' +
        (en ? 'Request: ' : 'نوع الطلب: ') + type + '\n\n' + msg;
      window.open('https://wa.me/966567015017?text=' + encodeURIComponent(text), '_blank');
    });
    ['name', 'phone', 'message'].forEach(function (n) {
      if (f && f[n]) f[n].addEventListener('input', function () { document.getElementById('formErr').textContent = ''; });
    });
  });
})();
