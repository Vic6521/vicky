// 原来的交互：导航高亮、入场、滚动影像、逐字显现、磁吸、聚光灯、项目叠卡、跟随光标。
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  [
    initNav,
    initReveal,
    initMarquee,
    initAboutText,
    initMagnet,
    initSpotlight,
    initProjectStack,
    initCursorGlow,
    initContact
  ].forEach(function (start) {
    try { start(); } catch (error) { console.error(error); }
  });

  function initNav() {
    var links = document.querySelectorAll('.nav-link');
    var sections = [];
    links.forEach(function (link) {
      var section = document.querySelector(link.getAttribute('href'));
      if (section) sections.push(section);
    });

    function update() {
      var marker = window.scrollY + window.innerHeight * 0.35;
      var current = '';
      sections.forEach(function (section) {
        var top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = section.id;
      });
      links.forEach(function (link) {
        var active = link.getAttribute('href') === '#' + current;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initReveal() {
    var nodes = document.querySelectorAll('[data-fade]');
    if (!nodes.length || reduceMotion) {
      nodes.forEach(function (node) { node.classList.add('is-in'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    nodes.forEach(function (node) { observer.observe(node); });
  }

  function initMarquee() {
    var section = document.querySelector('.marquee');
    if (!section) return;
    section.querySelectorAll('.marquee-track').forEach(function (track) {
      var items = Array.prototype.slice.call(track.children);
      items.forEach(function (item) { track.appendChild(item.cloneNode(true)); });
      items.forEach(function (item) { track.appendChild(item.cloneNode(true)); });
    });
    var rows = section.querySelectorAll('.marquee-track');

    function update() {
      if (reduceMotion) return;
      var top = section.getBoundingClientRect().top + window.scrollY;
      var offset = (window.scrollY - top + window.innerHeight) * 0.3;
      if (rows[0]) rows[0].style.transform = 'translateX(' + (offset - 200) + 'px)';
      if (rows[1]) rows[1].style.transform = 'translateX(' + (-(offset - 200)) + 'px)';
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initAboutText() {
    var paragraph = document.getElementById('about-text');
    if (!paragraph || reduceMotion) return;
    var words = paragraph.textContent.split(' ');
    paragraph.textContent = '';
    words.forEach(function (word, index) {
      var holder = document.createElement('span');
      holder.className = 'about-word';
      Array.from(word).forEach(function (char) {
        var span = document.createElement('span');
        span.className = 'about-char';
        span.textContent = char;
        span.style.opacity = '0.2';
        holder.appendChild(span);
      });
      paragraph.appendChild(holder);
      if (index < words.length - 1) paragraph.appendChild(document.createTextNode(' '));
    });

    function update() {
      var rect = paragraph.getBoundingClientRect();
      var start = window.innerHeight * 0.8;
      var end = window.innerHeight * 0.2;
      var progress = (start - rect.top) / ((rect.bottom - rect.top) + (start - end));
      var clamped = Math.min(Math.max(progress, 0), 1);
      var spans = paragraph.querySelectorAll('.about-char');
      spans.forEach(function (span, index) {
        var from = index / spans.length;
        var to = from + 1 / spans.length;
        var local = (clamped - from) / (to - from);
        span.style.opacity = String(0.2 + 0.8 * Math.min(Math.max(local, 0), 1));
      });
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  function initMagnet() {
    var magnet = document.querySelector('[data-magnet]');
    if (!magnet || reduceMotion || !window.matchMedia('(pointer: fine)').matches) return;
    var padding = 150;
    var strength = 3;

    magnet.addEventListener('mousemove', function (event) {
      var rect = magnet.getBoundingClientRect();
      var centerX = rect.left + rect.width / 2;
      var centerY = rect.top + rect.height / 2;
      var nearX = Math.abs(centerX - event.clientX) < rect.width / 2 + padding;
      var nearY = Math.abs(centerY - event.clientY) < rect.height / 2 + padding;
      if (!nearX || !nearY) {
        magnet.style.transform = '';
        magnet.style.transition = 'transform 0.6s ease-in-out';
        return;
      }
      magnet.style.transition = 'transform 0.3s ease-out';
      magnet.style.transform = 'translate3d(' + ((event.clientX - centerX) / strength) + 'px, ' + ((event.clientY - centerY) / strength) + 'px, 0)';
    });

    magnet.addEventListener('mouseleave', function () {
      magnet.style.transition = 'transform 0.6s ease-in-out';
      magnet.style.transform = '';
    });
  }

  function initSpotlight() {
    document.querySelectorAll('.spotlight').forEach(function (card) {
      card.addEventListener('mousemove', function (event) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', (event.clientX - rect.left) + 'px');
        card.style.setProperty('--spot-y', (event.clientY - rect.top) + 'px');
      });
    });
  }

  function initProjectStack() {
    var stack = document.getElementById('project-stack');
    if (!stack) return;
    var cards = stack.querySelectorAll('.project-card');

    function update() {
      if (reduceMotion) {
        cards.forEach(function (card) { card.style.transform = ''; });
        return;
      }
      var rect = stack.getBoundingClientRect();
      var scrollable = rect.height - window.innerHeight;
      var passed = Math.min(Math.max(-rect.top, 0), Math.max(scrollable, 0));
      var progress = scrollable > 0 ? passed / scrollable : 0;
      cards.forEach(function (card, index) {
        var start = index / cards.length;
        var span = 1 - start || 1;
        var local = Math.min(Math.max((progress - start) / span, 0), 1);
        var target = 1 - (cards.length - 1 - index) * 0.03;
        card.style.transform = 'scale(' + (1 + (target - 1) * local) + ')';
      });
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  function initCursorGlow() {
    var glow = document.querySelector('.cursor-glow');
    if (!glow || reduceMotion || !window.matchMedia('(pointer: fine)').matches) return;
    var currentX = -600;
    var currentY = -600;
    var targetX = -600;
    var targetY = -600;

    window.addEventListener('pointermove', function (event) {
      targetX = event.clientX;
      targetY = event.clientY;
    }, { passive: true });

    function tick() {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      glow.style.transform = 'translate3d(' + currentX + 'px, ' + currentY + 'px, 0)';
      window.requestAnimationFrame(tick);
    }

    tick();
  }

  function initContact() {
    document.querySelectorAll('a.contact-btn').forEach(function (link) {
      link.addEventListener('click', function (event) {
        var href = link.getAttribute('href') || '';
        if (href.indexOf('mailto:') === 0) return;

        var hash = href.split('#')[1];
        var target = hash ? document.getElementById(hash) : null;
        var staysHere = href.charAt(0) === '#';
        if (!target || !staysHere) return;

        event.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    });
  }
})();
