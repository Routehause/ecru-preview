/* Giselle Homes — site behaviour */
(function () {
  var doc = document, html = doc.documentElement;
  var ROOT = html.getAttribute('data-root') || '';
  var L = window.GH_LISTINGS || [];
  var WA = '2348023102481';
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); };
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>';
  var STATUS = { sale: 'For sale', rent: 'For rent', shortlet: 'Short let' };
  var TYPE = { residential: 'Residential', commercial: 'Commercial', land: 'Land', hospitality: 'Hospitality' };
  html.classList.remove('no-js');

  /* header */
  var hdr = $('.hdr');
  function onScroll() { if (hdr) hdr.classList.toggle('is-stuck', window.scrollY > 24); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  var burger = $('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = html.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      doc.body.style.overflow = open ? 'hidden' : '';
    });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && html.classList.contains('menu-open')) burger.click(); });
  }

  /* reveal */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }) : null;
  function reveal(scope) { $$('.rv:not(.is-in)', scope).forEach(function (el, i) { if (!io) { el.classList.add('is-in'); return; } io.observe(el); }); }

  /* films: hero starts at once, the others when they come into view */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saver = navigator.connection && navigator.connection.saveData;
  function startFilm(v) {
    if (reduce || saver || v.getAttribute('src')) return;
    v.src = v.getAttribute('data-src');
    v.addEventListener('playing', function () { v.classList.add('is-on'); }, { once: true });
    var p = v.play(); if (p && p.catch) p.catch(function () { });
  }
  function films(scope) {
    $$('video[data-src]', scope).forEach(function (v) {
      if (v.closest('.hero') || !('IntersectionObserver' in window)) { startFilm(v); return; }
      var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { startFilm(v); o.disconnect(); } }, { rootMargin: '300px' });
      o.observe(v);
    });
  }
  films(document);

  /* helpers */
  function img(l, i) { return ROOT + 'assets/img/listings/' + l.images[i || 0]; }
  function url(l) { return ROOT + 'property/?id=' + encodeURIComponent(l.id); }
  function waLink(text, phone) { return 'https://wa.me/' + String(phone || WA).replace(/\D/g, '') + '?text=' + encodeURIComponent(text); }
  function meta(l) {
    var m = [];
    if (l.beds) m.push(l.beds + ' bedroom' + (String(l.beds) === '1' ? '' : 's'));
    m.push(TYPE[l.type] || '');
    if (l.priceNote) m.push(l.priceNote);
    return m.filter(Boolean).join(' · ');
  }
  function placeholder(l) {
    return '<div class="pc__ph"><img src="' + ROOT + 'assets/img/logo.webp" alt="" width="74" height="74"><span>' + esc(l.area.split(',')[0]) + '</span><small>Details on request</small></div>';
  }
  function card(l) {
    var pic = l.images && l.images.length
      ? '<img src="' + img(l) + '" alt="' + esc(l.title + ', ' + l.area) + '" loading="lazy" decoding="async">'
      : placeholder(l);
    return '<a class="pc rv" href="' + url(l) + '">' +
      '<div class="pc__img"><span class="pc__tag">' + STATUS[l.status] + '</span>' + pic + '</div>' +
      '<div class="pc__body"><span class="pc__area">' + esc(l.area) + '</span>' +
      '<h3 class="pc__title">' + esc(l.title) + '</h3><span class="pc__price">' + esc(l.price) + '</span>' +
      '<span class="pc__meta">' + esc(meta(l)) + '</span></div></a>';
  }

  /* home: featured */
  var feat = $('[data-featured]');
  if (feat) {
    var f = L.filter(function (l) { return l.featured; }).slice(0, 5);
    if (f.length < 5) f = f.concat(L.filter(function (l) { return !l.featured; })).slice(0, 5);
    feat.innerHTML = f.map(card).join('');
    $$('[data-count]').forEach(function (el) { el.textContent = L.length; });
  }

  /* home: locations */
  var locs = $('[data-locs]');
  if (locs) {
    var regions = [];
    L.forEach(function (l) { if (regions.indexOf(l.region) < 0) regions.push(l.region); });
    var view = $('[data-locs-view]'), items = '';
    regions.forEach(function (r, i) {
      var inR = L.filter(function (l) { return l.region === r; });
      var withImg = inR.filter(function (l) { return l.images && l.images.length; })[0];
      items += '<a href="' + ROOT + 'property-listing/?region=' + encodeURIComponent(r) + '" data-i="' + i + '"><b>' + esc(r) + '</b><span>' + inR.length + (inR.length === 1 ? ' property' : ' properties') + '</span>' + ARROW + '</a>';
      if (withImg && view) view.insertAdjacentHTML('beforeend', '<img data-i="' + i + '" src="' + img(withImg) + '" alt="' + esc(withImg.title) + '" loading="lazy" decoding="async"' + (i === 0 ? ' class="is-on"' : '') + '>');
    });
    locs.innerHTML = items;
    var links = $$('a', locs); if (links[0]) links[0].classList.add('is-on');
    links.forEach(function (a) {
      var on = function () {
        var pic = view && $('img[data-i="' + a.getAttribute('data-i') + '"]', view);
        if (!pic) return;
        links.forEach(function (x) { x.classList.toggle('is-on', x === a); });
        $$('img', view).forEach(function (x) { x.classList.toggle('is-on', x === pic); });
      };
      a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
    });
  }

  /* properties index */
  var grid = $('[data-grid]');
  if (grid) {
    var qs = new URLSearchParams(location.search);
    var state = { status: qs.get('status') || 'all', type: qs.get('type') || 'all', region: qs.get('region') || 'all' };
    var sel = $('[data-region]');
    if (sel) {
      var rs = []; L.forEach(function (l) { if (rs.indexOf(l.region) < 0) rs.push(l.region); });
      sel.innerHTML = '<option value="all">All locations</option>' + rs.map(function (r) { return '<option value="' + esc(r) + '">' + esc(r) + '</option>'; }).join('');
      if (rs.indexOf(state.region) < 0) state.region = 'all';
      sel.value = state.region;
      sel.addEventListener('change', function () { state.region = sel.value; draw(true); });
    }
    $$('[data-f]').forEach(function (b) {
      b.addEventListener('click', function () { state[b.getAttribute('data-f')] = b.getAttribute('data-v'); draw(true); });
    });
    function draw(push) {
      var out = L.filter(function (l) {
        return (state.status === 'all' || l.status === state.status) &&
          (state.type === 'all' || l.type === state.type || (state.type === 'commercial' && l.type === 'hospitality')) &&
          (state.region === 'all' || l.region === state.region);
      });
      $$('[data-f]').forEach(function (b) { b.setAttribute('aria-pressed', state[b.getAttribute('data-f')] === b.getAttribute('data-v') ? 'true' : 'false'); });
      grid.innerHTML = out.length ? out.map(card).join('') : '<p class="empty" style="grid-column:1/-1">No properties match these filters at the moment. Please <a class="link" href="' + ROOT + 'contact-us/">tell us what you are looking for</a>.</p>';
      var c = $('[data-fcount]'); if (c) c.textContent = out.length + (out.length === 1 ? ' property' : ' properties');
      reveal(grid);
      if (push && history.replaceState) {
        var p = []; ['status', 'type', 'region'].forEach(function (k) { if (state[k] !== 'all') p.push(k + '=' + encodeURIComponent(state[k])); });
        history.replaceState(null, '', location.pathname + (p.length ? '?' + p.join('&') : ''));
      }
    }
    draw(false);
  }

  /* property detail */
  var pd = $('[data-property]');
  if (pd) {
    var id = new URLSearchParams(location.search).get('id');
    var l = L.filter(function (x) { return x.id === id; })[0];
    if (!l) {
      pd.innerHTML = '<section class="phead"><div class="wrap"><span class="eyebrow">Properties</span><h1 class="h1">This property is no longer listed.</h1><p class="lede" style="margin-top:22px">It may have been sold or let. Please see our current portfolio.</p><p style="margin-top:30px"><a class="btn btn--solid" href="' + ROOT + 'property-listing/">View all properties</a></p></div></section>';
    } else {
      doc.title = l.title + ', ' + l.area + ' | Giselle Homes';
      var md = $('meta[name="description"]'); if (md) md.setAttribute('content', l.summary);
      var has = l.images && l.images.length;
      var msg = 'Hello Giselle Homes, I am interested in: ' + l.title + ' (' + l.area + ', ' + l.price + '). ' + location.href;
      var phone = l.phone || '+' + WA;
      var h = '';
      h += '<section class="pd-top"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="' + ROOT + '">Home</a><span>/</span><a href="' + ROOT + 'property-listing/">Properties</a><span>/</span><span>' + esc(l.area) + '</span></nav>' +
        '<div class="pd-top__grid"><div><h1 class="h1">' + esc(l.title) + '</h1><div class="pd-tags"><span>' + STATUS[l.status] + '</span><span>' + TYPE[l.type] + '</span><span>' + esc(l.area) + '</span>' + (l.beds ? '<span>' + esc(l.beds) + ' bed</span>' : '') + '</div></div>' +
        '<div class="pd-price"><span>' + (l.status === 'sale' ? 'Price' : l.status === 'rent' ? 'Rent' : 'Rate') + '</span><b>' + esc(l.price) + '</b>' + (l.priceNote ? '<span style="color:var(--ink-3)">' + esc(l.priceNote) + '</span>' : '') + '</div></div></div></section>';
      if (has) {
        h += '<section class="gal"><div class="gal__main" data-gal>' + l.images.map(function (s, i) { return '<img src="' + img(l, i) + '" alt="' + esc(l.title + ', photo ' + (i + 1)) + '"' + (i ? ' loading="lazy"' : '') + (i === 0 ? ' class="is-on"' : '') + '>'; }).join('') +
          (l.video ? '<video class="gal__film is-first" muted loop playsinline preload="none" data-src="' + ROOT + 'assets/video/' + l.video + '"></video>' : '') +
          (l.staged ? '<span class="gal__note">' + esc(l.stagedNote || 'Virtually staged. Furnishings and finishes are indicative.') + '</span>' : '') +
          (l.images.length > 1 ? '<div class="gal__nav"><span data-gal-n>1 / ' + l.images.length + '</span><button type="button" data-gal-prev aria-label="Previous photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M20 12H4M10 6l-6 6 6 6"/></svg></button><button type="button" data-gal-next aria-label="Next photo">' + ARROW + '</button></div>' : '') +
          '</div>' + (l.images.length > 1 ? '<div class="wrap"><div class="gal__thumbs">' + l.images.map(function (s, i) { return '<button type="button" data-gal-t="' + i + '" aria-label="Photo ' + (i + 1) + '"' + (i === 0 ? ' aria-current="true"' : '') + '><img src="' + img(l, i) + '" alt="" loading="lazy"></button>'; }).join('') + '</div></div>' : '') + '</section>';
      } else {
        h += '<section class="wrap"><div class="gal__ph">' + placeholder(l).replace('Details on request', 'Photographs and documents on request') + '</div></section>';
      }
      h += '<section class="sec--tight sec"><div class="wrap pd"><div class="pd__main">';
      h += '<div><p class="lede">' + esc(l.description[0]) + '</p>' + l.description.slice(1).map(function (p) { return '<p class="body">' + esc(p) + '</p>'; }).join('') + '</div>';
      if (l.options && l.options.length) h += '<div><h2>' + (l.status === 'sale' ? 'Available options' : 'Options') + '</h2><ul class="opts">' + l.options.map(function (o) { return '<li><b>' + esc(o[0]) + '</b><i>' + esc(o[1]) + '</i>' + (o[2] ? '<span>' + esc(o[2]) + '</span>' : '') + '</li>'; }).join('') + '</ul></div>';
      if (l.features && l.features.length) h += '<div><h2>Features</h2><ul class="feats">' + l.features.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
      if (l.facts && l.facts.length) h += '<div><h2>Details</h2><dl class="facts">' + l.facts.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl></div>';
      h += '</div><aside class="enq"><span class="k">' + STATUS[l.status] + '</span><p class="v">' + esc(l.price) + '</p>' + (l.priceNote ? '<p class="s">' + esc(l.priceNote) + '</p>' : '') +
        '<div class="enq__btns"><a class="btn btn--solid" href="' + waLink(msg, phone) + '" target="_blank" rel="noopener">Enquire on WhatsApp</a><a class="btn" href="tel:' + esc(phone.replace(/\s/g, '')) + '">Call ' + esc(phone) + '</a><a class="btn" href="mailto:enquiries@gisellehomes.com?subject=' + encodeURIComponent(l.title + ', ' + l.area) + '&body=' + encodeURIComponent(msg) + '">Email us</a>' +
        (l.link ? '<a class="btn" href="' + esc(l.link[1]) + '" target="_blank" rel="noopener">' + esc(l.link[0]) + '</a>' : '') + '</div>' +
        '<p class="small">Inspections are by appointment. Prices and availability are as advised at the time of listing and should be confirmed with Giselle Homes.</p></aside></div></section>';
      var rel = L.filter(function (x) { return x.id !== l.id && x.region === l.region; }).concat(L.filter(function (x) { return x.id !== l.id && x.region !== l.region && x.status === l.status; })).slice(0, 3);
      if (rel.length) h += '<section class="sec bg-paper"><div class="wrap"><div class="shead"><div><span class="eyebrow">More from the portfolio</span><h2 class="h2">You may also consider</h2></div><div class="shead__r"><a class="link" href="' + ROOT + 'property-listing/">All properties ' + ARROW + '</a></div></div><div class="pgrid">' + rel.map(card).join('') + '</div></div></section>';
      pd.innerHTML = h;
      var gm = $('[data-gal]', pd);
      films(pd);
      var film = gm && $('.gal__film', gm);
      if (gm && l.images.length > 1) {
        var cur = 0, pics = $$('img', gm), th = $$('[data-gal-t]', pd), n = $('[data-gal-n]', pd);
        var fit = function () { gm.classList.toggle('is-contain', pics[cur].naturalHeight > pics[cur].naturalWidth * 1.05); };
        var go = function (i) {
          cur = (i + pics.length) % pics.length;
          pics.forEach(function (p, k) { p.classList.toggle('is-on', k === cur); });
          th.forEach(function (t, k) { if (k === cur) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
          if (n) n.textContent = (cur + 1) + ' / ' + pics.length;
          if (film) film.classList.toggle('is-first', cur === 0);
          if (pics[cur].complete) fit(); else pics[cur].addEventListener('load', fit, { once: true });
        };
        $('[data-gal-next]', pd).addEventListener('click', function () { go(cur + 1); });
        $('[data-gal-prev]', pd).addEventListener('click', function () { go(cur - 1); });
        th.forEach(function (t, k) { t.addEventListener('click', function () { go(k); }); });
        doc.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); });
        var x0 = null;
        gm.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
        gm.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 45) go(cur + (dx < 0 ? 1 : -1)); x0 = null; }, { passive: true });
      } else if (gm) {
        var one = $('img', gm);
        var f1 = function () { gm.classList.toggle('is-contain', one.naturalHeight > one.naturalWidth * 1.05); };
        if (one.complete) f1(); else one.addEventListener('load', f1, { once: true });
      }
    }
  }

  /* contact form: opens WhatsApp or email with the message written out */
  var form = $('[data-form]');
  if (form) {
    var build = function () {
      var g = function (n) { var el = form.elements[n]; return el ? el.value.trim() : ''; };
      if (!g('name') || !g('message')) { form.reportValidity(); return null; }
      return 'Hello Giselle Homes,\n\nName: ' + g('name') + (g('phone') ? '\nPhone: ' + g('phone') : '') + (g('email') ? '\nEmail: ' + g('email') : '') + '\nInterest: ' + g('interest') + '\n\n' + g('message');
    };
    form.addEventListener('submit', function (e) { e.preventDefault(); var t = build(); if (t) window.open(waLink(t), '_blank', 'noopener'); });
    var mail = $('[data-mail]', form);
    if (mail) mail.addEventListener('click', function () { var t = build(); if (t) location.href = 'mailto:enquiries@gisellehomes.com?subject=' + encodeURIComponent('Website enquiry') + '&body=' + encodeURIComponent(t); });
  }

  var y = $('[data-year]'); if (y) y.textContent = new Date().getFullYear();
  reveal(doc);
})();
