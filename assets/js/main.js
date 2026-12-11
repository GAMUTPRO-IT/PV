/* Putuo Village 普陀村 — page behaviour.
   Mirrors the live site's scripts (menu, back-to-top, Flickity / slick carousels,
   fundraising popup, quantity buttons) and adds the client-side 中/EN switch. */
(function ($) {
  'use strict';

  var root = document.documentElement;

  /* ---------- Language (中 / EN) ---------- */
  function applyLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'en' ? 'en' : 'zh-hans');
    document.body.classList.toggle('lang-eng', lang === 'en');
    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
    $('[data-ph-zh]').each(function () { this.setAttribute('placeholder', this.getAttribute('data-ph-' + lang) || ''); });
    $('[data-text-zh]').each(function () { this.textContent = this.getAttribute('data-text-' + lang) || ''; });
  }
  function currentLang() { return root.getAttribute('data-lang') === 'en' ? 'en' : 'zh'; }
  applyLang(currentLang());

  $(function () {
    /* ---------- Purple Bamboo Valley colours for ?section=bamboo_forest (as on the live site) ---------- */
    if (location.href.indexOf('bamboo_forest') > -1) {
      $('.upper-nav-list a').removeClass('active');
      $('.upper-nav-list a.bambooforest').addClass('active');
      $('.lower-nav-list').removeClass('active');
      $('.lower-nav-list.bambooforest').addClass('active');
      $('.putuo-desktop-navbar, .putuo-navbar, .putuo-logo, footer').removeClass('putigang').addClass('bambooforest');
    }

    $('.btn-language').on('click', function (e) {
      e.preventDefault();
      var next = currentLang() === 'zh' ? 'en' : 'zh';
      try { localStorage.setItem('pv-lang', next); } catch (err) { /* storage unavailable */ }
      applyLang(next);
      // carousels measure text, so let them re-measure after the switch
      setTimeout(function () {
        $('.no-left-flickity.flickity-enabled').flickity('resize');
        $('.infinite-scroll-carousel.slick-initialized').slick('setPosition');
      }, 50);
    });

    /* ---------- Mobile menu ---------- */
    $('.menu-toggler').on('click', function () {
      $(this).toggleClass('open');
      $('.fullscreen-menu').toggleClass('activated');
    });

    /* ---------- Back to top ---------- */
    var btn = $('#button');
    $(window).on('scroll', function () {
      if ($(window).scrollTop() > 200) btn.addClass('show'); else btn.removeClass('show');
    });
    btn.on('click', function (e) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: 0 }, 300);
    });

    /* ---------- Links to a section on the same page ---------- */
    function scrollToHash(hash) {
      var target = $(hash);
      if (hash.length > 1 && target.length) $('html, body').animate({ scrollTop: target.offset().top - 160 }, 600);
    }
    $('.link-to-section').on('click', function (e) {
      var href = $(this).attr('href') || '';
      var i = href.indexOf('#');
      if (i < 0) return;
      var page = href.slice(0, i), hash = href.slice(i);
      var here = location.pathname.split('/').pop() || 'index.html';
      if (page === '' || page === here) { e.preventDefault(); scrollToHash(hash); }
    });
    if (location.hash.length > 1) setTimeout(function () { scrollToHash(location.hash); }, 300);

    /* ---------- Flickity carousels (tablet / phone widths) ---------- */
    setTimeout(function () {
      // same two calls, in the same order, as the live site
      $('.no-left-flickity').flickity({
        freeScroll: false, contain: true, pageDots: false, groupCells: true, prevNextButtons: false, cellAlign: 'left'
      });
      $('.no-left-flickity.next-button').flickity({
        freeScroll: false, contain: true, pageDots: false, groupCells: true, prevNextButtons: true, cellAlign: 'left'
      });
    }, 500);

    /* ---------- Reviews carousel ---------- */
    $('.infinite-scroll-carousel').slick({
      infinite: true, slidesToShow: 3, slidesToScroll: 3,
      responsive: [
        { breakpoint: 1000, settings: { slidesToShow: 2, slidesToScroll: 1 } },
        { breakpoint: 700, settings: { slidesToShow: 1, slidesToScroll: 1 } }
      ]
    });

    /* ---------- Product popup: quantity buttons (visual only) ---------- */
    $('.quantity-ctrl-btn.increase').on('click', function (e) {
      e.preventDefault();
      var box = $(this).parent(), v = parseInt(box.find("input[name='displayqty']").val(), 10) || 0;
      box.find("input[name='displayqty']").val(v + 1);
    });
    $('.quantity-ctrl-btn.decrease').on('click', function (e) {
      e.preventDefault();
      var box = $(this).parent(), v = parseInt(box.find("input[name='displayqty']").val(), 10) || 0;
      if (v > 1) v -= 1;
      box.find("input[name='displayqty']").val(v);
    });

    /* ---------- Gallery popups: previous / next ---------- */
    $('.btn-navi-modal').on('click', function () {
      var modal = $(this).closest('.modal');
      var m = /^(.*-)(\d+)$/.exec(modal.attr('id') || '');
      if (!m) return;
      var n = parseInt(m[2], 10) + ($(this).hasClass('next') ? 1 : -1);
      var target = $('#' + m[1] + n);
      if (!target.length) return;
      modal.one('hidden.bs.modal', function () { target.modal('show'); });
      modal.modal('hide');
    });

    /* ---------- Event countdown badges ---------- */
    var today = new Date(); today.setHours(0, 0, 0, 0);
    $('.js-countdown').each(function () {
      var p = (this.getAttribute('data-start') || '').split('-');
      if (p.length !== 3) return;
      var days = Math.round((new Date(+p[0], +p[1] - 1, +p[2]) - today) / 86400000);
      this.textContent = days > 0 ? String(days) : '-';
    });

    /* ---------- Donation form: amount buttons + field check (visual only) ---------- */
    var donation = $('form.donation-form');
    if (donation.length) {
      var amount = donation.find("input[name='amount']");
      amount.hide();
      donation.find("input[name='donation-amount']").on('change', function () {
        donation.find('.putuo-radio-group').removeClass('is-invalid');
        if ($(this).val() !== '') { amount.hide().val($(this).val()).removeClass('is-invalid'); }
        else { amount.show().val('').trigger('focus'); }
      });
      donation.find('input, select').on('input change', function () { $(this).removeClass('is-invalid'); });
      donation.on('submit', function (e) {
        e.preventDefault();
        var ok = true;
        var mark = function (el, bad) { el.toggleClass('is-invalid', bad); if (bad) ok = false; };
        mark(donation.find("select[name='subject']"), !donation.find("select[name='subject']").val());
        var picked = donation.find("input[name='donation-amount']:checked");
        donation.find('.putuo-radio-group').toggleClass('is-invalid', !picked.length);
        if (!picked.length) ok = false;
        else if (picked.val() === '') mark(amount, !(parseFloat(amount.val()) > 0));
        mark(donation.find("input[name='name']"), !$.trim(donation.find("input[name='name']").val()));
        mark(donation.find("input[name='email']"), !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donation.find("input[name='email']").val()));
        mark(donation.find("input[name='phone_number']"), !/^[+0-9][0-9\s-]{6,}$/.test($.trim(donation.find("input[name='phone_number']").val())));
        donation.find('.visual-note').toggleClass('show', ok);
        if (!ok) {
          var first = donation.find('.is-invalid').first();
          if (first.length) $('html, body').animate({ scrollTop: first.offset().top - 200 }, 300);
        }
      });
    }

    /* ---------- Forms are visual only on this copy ---------- */
    $('form.js-visual').on('submit', function (e) {
      e.preventDefault();
      $(this).find('.visual-note').addClass('show');
    });

    /* ---------- Fundraising poster (菩提港 home), like the live site ---------- */
    setTimeout(function () { $('.popupmodal').modal('show'); }, 1000);

    /* ---------- Footer year ---------- */
    $('.js-year').text(new Date().getFullYear());
  });
})(jQuery);

// ---- YouTube players ----
// YouTube only plays inside a page that has a web address (http/https).
// When a page is opened straight from a file (file://), the browser sends no address,
// YouTube answers "Error 153", so we show a picture that opens the video on YouTube instead.
(function ($) {
  var onFile = location.protocol === 'file:';

  function videoId(url) { var m = /embed\/([\w-]+)/.exec(url || ''); return m ? m[1] : ''; }

  function toFallback(iframe) {
    var id = videoId(iframe.getAttribute('src') || iframe.getAttribute('data-src'));
    if (!id) return;
    var a = document.createElement('a');
    a.className = 'yt-fallback ' + (iframe.className || '');
    a.href = 'https://www.youtube.com/watch?v=' + id;
    a.target = '_blank';
    a.rel = 'noopener';
    a.style.backgroundImage = "url('https://i.ytimg.com/vi/" + id + "/hqdefault.jpg')";
    if (iframe.getAttribute('height')) a.style.height = iframe.getAttribute('height') + 'px';
    a.innerHTML = '<span><x-zh>在 YouTube 观看（直接打开文件时无法内嵌播放）</x-zh><x-en>Watch on YouTube (videos can\'t play inside a page opened as a file)</x-en></span>';
    iframe.parentNode.replaceChild(a, iframe);
  }

  $(function () {
    if (onFile) {
      $('iframe[src*="youtube.com/embed"], iframe[data-src*="youtube.com/embed"]').each(function () { toFallback(this); });
      return;
    }
    // Pop-up video: load the player when the pop-up opens, stop it when it closes
    $('#chunzhongmanyou')
      .on('show.bs.modal', function () {
        $(this).find('iframe[data-src]').each(function () { this.src = this.getAttribute('data-src') + '?autoplay=1'; });
      })
      .on('hidden.bs.modal', function () {
        $(this).find('iframe[data-src]').attr('src', '');
      });
  });
})(jQuery);
