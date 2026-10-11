document.addEventListener('DOMContentLoaded', function () {
  var btn = document.getElementById('menu-btn');
  var menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    menu.style.maxHeight = '0px';
    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      menu.style.maxHeight = isOpen ? '0px' : menu.scrollHeight + 'px';
      var iconOpen = document.getElementById('icon-open');
      var iconClose = document.getElementById('icon-close');
      if (iconOpen && iconClose) {
        iconOpen.classList.toggle('hidden');
        iconClose.classList.toggle('hidden');
      }
    });
  }

  // Highlight active link based on current page URL
  var path = window.location.pathname;
  var page = path.split('/').pop().split('#')[0].split('?')[0];
  if (!page || page === '' || page === '/' || page === 'index' || page === 'index.html') {
    page = 'index.html';
  }
  var pageBase = page.replace(/\.html$/, '');

  document.querySelectorAll('header nav a[href]').forEach(function (link) {
    var href = link.getAttribute('href');
    if (!href) return;
    var linkPage = href.split('#')[0].split('?')[0].split('/').pop();
    if (!linkPage) return;
    var linkBase = linkPage.replace(/\.html$/, '');

    if (linkBase === pageBase || (pageBase === 'index' && (linkBase === 'index' || linkBase === ''))) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
      if (link.classList.contains('nav-link')) {
        link.style.borderBottomColor = '#1F3358';
      }
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
      if (link.classList.contains('nav-link')) {
        link.style.borderBottomColor = 'transparent';
      }
    }
  });

  var nav = document.getElementById('site-nav');
  if (nav) {
    var onScroll = function () {
      if (window.scrollY > 8) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  var revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }
    // Safety net: never let content stay permanently invisible if the
    // observer is slow, blocked, or misses an element (e.g. full-page
    // screenshots, print/export tools, unusual layouts).
    window.setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }, 2000);
  }

  // Smooth page-to-page fade transition (progressive enhancement; native
  // @view-transition CSS handles this natively in supporting browsers, this
  // covers everyone else with a lightweight fade).
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && !('startViewTransition' in document)) {
    document.querySelectorAll('a[href]').forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href || href.charAt(0) === '#') return;
      if (link.target === '_blank' || link.hasAttribute('download')) return;
      if (href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0) return;
      if (href.indexOf('http') === 0 && href.indexOf(window.location.origin) !== 0) return;
      link.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        document.body.classList.add('page-leaving');
        window.setTimeout(function () {
          window.location.href = href;
        }, 200);
      });
    });
  }
});

