(function () {
  'use strict';

  // Mobile menu
  var menuToggle = document.getElementById('menu-toggle');
  var menuClose = document.getElementById('menu-close');
  var mobilePanel = document.getElementById('mobile-panel');

  if (menuToggle && mobilePanel) {
    var openMenu = function () {
      mobilePanel.hidden = false;
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (menuClose) menuClose.focus();
    };

    var closeMenu = function () {
      mobilePanel.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      menuToggle.focus();
    };

    menuToggle.addEventListener('click', openMenu);
    if (menuClose) menuClose.addEventListener('click', closeMenu);

    mobilePanel.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobilePanel.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mobilePanel.hidden) {
        closeMenu();
      }
    });
  }

  // Selected work stage & playhead (desktop 1024px+)
  var workList = document.querySelector('.work-list');
  var playhead = document.getElementById('work-playhead');
  var stageFrame = document.getElementById('stage-frame');
  var stageImg = document.getElementById('stage-img');
  var stageVideoLink = document.getElementById('stage-video-link');
  var stageTextFallback = document.getElementById('stage-text-fallback');
  var stageTextLabel = document.getElementById('stage-text-label');
  var workItems = Array.prototype.slice.call(document.querySelectorAll('[data-work-item]'));

  function setActiveItem(item) {
    if (!item || !stageFrame) return;

    workItems.forEach(function (el) {
      el.classList.toggle('is-active', el === item);
    });

    // Move playhead
    if (playhead && workList) {
      var listRect = workList.getBoundingClientRect();
      var itemRect = item.getBoundingClientRect();
      var topOffset = itemRect.top - listRect.top;
      playhead.style.transform = 'translateY(' + Math.round(topOffset) + 'px)';
      playhead.style.height = Math.round(itemRect.height) + 'px';
    }

    // Update stage frame aspect ratio
    var aspect = item.getAttribute('data-aspect') || '16/10';
    stageFrame.classList.toggle('is-9-16', aspect === '9/16');
    stageFrame.classList.toggle('is-16-10', aspect !== '9/16');

    var type = item.getAttribute('data-type') || 'image';
    if (type === 'text') {
      if (stageImg) stageImg.hidden = true;
      if (stageVideoLink) stageVideoLink.hidden = true;
      if (stageTextFallback && stageTextLabel) {
        stageTextLabel.textContent = item.getAttribute('data-stage-title') || '';
        stageTextFallback.hidden = false;
      }
      return;
    }

    if (stageTextFallback) stageTextFallback.hidden = true;
    if (stageImg) {
      stageImg.hidden = false;
      var src = item.getAttribute('data-src');
      var alt = item.getAttribute('data-alt') || '';
      var w = item.getAttribute('data-width');
      var h = item.getAttribute('data-height');
      if (src && stageImg.getAttribute('src') !== src) {
        stageImg.setAttribute('src', src);
      }
      stageImg.setAttribute('alt', alt);
      if (w) stageImg.setAttribute('width', w);
      if (h) stageImg.setAttribute('height', h);
    }

    if (stageVideoLink) {
      var videoUrl = item.getAttribute('data-video-url');
      if (type === 'video' && videoUrl) {
        stageVideoLink.href = videoUrl;
        stageVideoLink.hidden = false;
      } else {
        stageVideoLink.hidden = true;
      }
    }
  }

  if (workItems.length && stageFrame) {
    workItems.forEach(function (item) {
      item.addEventListener('mouseenter', function () {
        setActiveItem(item);
      });
      item.addEventListener('focusin', function () {
        setActiveItem(item);
      });
    });

    // Initialize playhead position on load and resize
    var syncActive = function () {
      var active = document.querySelector('[data-work-item].is-active') || workItems[0];
      setActiveItem(active);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncActive);
    }
    window.addEventListener('load', syncActive);
    window.addEventListener('resize', syncActive);
    syncActive();
  }

  // Copy email button
  var copyBtn = document.getElementById('btn-copy-email');
  var copyStatus = document.getElementById('copy-status');
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', function () {
      var email = 'leulabiti97@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          copyStatus.textContent = 'Copied leulabiti97@gmail.com';
        }).catch(function () {
          copyStatus.textContent = 'Email: ' + email;
        });
      } else {
        copyStatus.textContent = 'Email: ' + email;
      }
    });
  }
})();
