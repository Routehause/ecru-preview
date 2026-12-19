#!/usr/bin/env python3
"""Builds the static pages of the Giselle Homes site into ../giselle-homes/.
Run: python3 giselle-build/build.py
Listings are NOT built here: they are read in the browser from giselle-homes/data/listings.js
"""
import json, os, html, datetime

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'giselle-homes')
V = '7'
SITE = 'https://www.gisellehomes.com/'
ARTS = json.load(open(os.path.join(HERE, 'articles.json'), encoding='utf-8'))
e = html.escape

ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>'
PHONE1, PHONE2 = '0809 176 4222', '0802 310 2481'
TEL1, TEL2 = '+2348091764222', '+2348023102481'
WA = 'https://wa.me/2348023102481?text=' + 'Hello%20Giselle%20Homes%2C%20I%20would%20like%20to%20make%20an%20enquiry.'
ADDRESS = 'Beulah Land Plaza, Plot 9, Block 113 Lekki-Epe Expressway, by 3rd Roundabout, Lekki Phase 1, Lagos'
INSTA = 'https://www.instagram.com/gisellehomes/'
FACEBOOK = ''  # paste the Facebook page address here and the icon appears
IG_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4.6"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none"/></svg>'
FB_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.6 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.6 1.6-1.6h1.7V3.300c-.3 0-1.300-.1-2.500-.1-2.400 0-4.100 1.500-4.100 4.200v2.400H7.600V13h2.700v8z"/></svg>'
SOCIAL = ('<div class="soc"><a href="' + INSTA + '" target="_blank" rel="noopener" aria-label="Giselle Homes on Instagram" title="Instagram">' + IG_SVG + '</a>'
          + (('<a href="' + FACEBOOK + '" target="_blank" rel="noopener" aria-label="Giselle Homes on Facebook" title="Facebook">' + FB_SVG + '</a>') if FACEBOOK else '') + '</div>')

NAV = [('property-listing/', 'Properties'), ('services/', 'Services'), ('about-us/', 'About'), ('blog-posts/', 'Insights'), ('contact-us/', 'Contact')]

SERVICES = [
    ('Real Estate Advisory', 'We provide expert guidance on property investments, market trends, and strategic real estate decisions to help clients maximize value and minimize risks.'),
    ('Sales of Commercial and Retail Real Estate', 'We facilitate the buying and selling of commercial and retail properties, ensuring profitable transactions for investors, business owners, and developers.'),
    ('Sales of Residential and Luxury Properties', 'From family homes to high-end luxury estates, we connect buyers with premium residential properties that match their lifestyle and investment goals.'),
    ('Property Development', 'We oversee the entire development process, from concept to completion, delivering high-quality residential, commercial, and mixed-use projects.'),
    ('Property Re-modelling and Renovation', 'We transform existing properties through expert remodeling and renovation services, enhancing functionality, aesthetics, and market value.'),
    ('Joint Ventures', 'We negotiate and structure joint venture transactions between landowners, developers and investors.'),
    ('Land Acquisition and Leasing Services', 'We assist clients in acquiring and leasing prime land for residential, commercial, and industrial use, ensuring legal compliance and best-value deals.'),
    ('Facility Management', 'We provide professional facility management services, maintaining properties to the highest standards for efficiency, safety, and long-term value.'),
]
BENEFITS = [
    ('Strategic Investment & Market Expertise', 'Giselle Homes provides data-driven insights and expert guidance to help businesses make informed real estate decisions. Whether acquiring, leasing, or selling commercial properties, we ensure optimal investment returns by leveraging market trends and strategic positioning.'),
    ('Tailored Solutions & End-to-End Services', 'We offer customized real estate solutions to match corporate objectives, from site selection and acquisition to property development and facility management. Our comprehensive approach streamlines the process, saving businesses time and resources while ensuring seamless transactions.'),
    ('Reliability & Long-Term Value', 'With a track record of integrity and excellence, Giselle Homes prioritizes transparency, professionalism, and client satisfaction. Our commitment to long-term partnerships means businesses can count on us for sustainable property solutions that support their growth and operational efficiency.'),
]
QUOTES = [
    ('Securing choice property is becoming increasingly difficult. But with GH, we were always able to get what we need or prefer for our projects.', 'Francis Otenaike', 'Town Planner'),
    ("It's rare to find a real estate company that listens, meets your expectations and adds a touch of class all the time. Most of them just want to sell what they have. Giselle Homes is a class above the rest.", 'Wole Awoniyi', 'Estate Developer'),
    ('Finding a trustable real estate developer for a major commercial project to work with in Africa can be like searching for a pin in a haystack. Giselle Homes proved trustworthy, professional and competent in every way.', 'Daniel Strotman', 'Foreign Investor'),
]


def fmt_date(d):
    y, m, dd = d.split('-')
    return '%d %s %s' % (int(dd), ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][int(m)], y)


def page(path, title, desc, body, root, over=False, current='', listings=False, extra_head=''):
    nav = ''.join('<a href="%s%s"%s>%s</a>' % (root, h, ' aria-current="page"' if h == current else '', t) for h, t in NAV)
    mnav = ''.join('<a class="big" href="%s%s">%s</a>' % (root, h, t) for h, t in [('', 'Home')] + NAV)
    canon = SITE + (path[:-10] if path.endswith('index.html') else path)
    doc = f'''<!doctype html>
<html lang="en" class="no-js" data-root="{root}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{canon}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Giselle Homes">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="{SITE}assets/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#12261f">
<link rel="icon" href="{root}assets/img/icon-180.png" type="image/png">
<link rel="apple-touch-icon" href="{root}assets/img/icon-180.png">
<link rel="preload" href="{root}assets/fonts/CormorantGaramond-normal-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{root}assets/fonts/Manrope-normal-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{root}assets/css/site.css?v={V}">
{extra_head}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="hdr {'hdr--over' if over else 'hdr--solid'}">
  <div class="wrap hdr__in">
    <a class="brand" href="{root or './'}" aria-label="Giselle Homes, home"><img src="{root}assets/img/logo.webp" alt="" width="50" height="50"><span>Giselle Homes</span></a>
    <nav class="nav" aria-label="Main">{nav}<a class="btn" href="{WA}" target="_blank" rel="noopener">Enquire</a></nav>
    <button class="burger" type="button" aria-label="Menu" aria-expanded="false"><i></i></button>
  </div>
</header>
<div class="mnav" aria-label="Mobile menu">
  <nav>{mnav}</nav>
  <div class="mnav__foot"><a href="tel:{TEL1}">{PHONE1}</a><a href="mailto:enquiries@gisellehomes.com">enquiries@gisellehomes.com</a><a href="{WA}" target="_blank" rel="noopener">WhatsApp us</a></div>
</div>
<main id="main">
{body}
</main>
<footer class="ftr">
  <div class="wrap">
    <div class="ftr__grid">
      <div><a class="brand" href="{root or './'}"><img src="{root}assets/img/logo.webp" alt="" width="58" height="58"><span>Giselle Homes</span></a><p class="ftr__tag">Think Luxury. Think Giselle Homes.</p>{SOCIAL}</div>
      <div><h4>Explore</h4><ul>{''.join('<li><a href="%s%s">%s</a></li>' % (root, h, t) for h, t in NAV)}</ul></div>
      <div><h4>Company</h4><ul><li><a href="{root}about-us/#leadership">Leadership</a></li><li><a href="{root}environment-and-safety/">Environment &amp; Safety</a></li><li><a href="{root}vacancies/">Vacancies</a></li><li><a href="https://madisongardenestate.com" target="_blank" rel="noopener">Madison Garden Estate</a></li><li><a href="{INSTA}" target="_blank" rel="noopener">Instagram</a></li></ul></div>
      <div><h4>Contact</h4><ul><li>{ADDRESS}</li><li><a href="tel:{TEL1}">{PHONE1}</a> &nbsp;|&nbsp; <a href="tel:{TEL2}">{PHONE2}</a></li><li><a href="mailto:enquiries@gisellehomes.com">enquiries@gisellehomes.com</a></li></ul></div>
    </div>
    <div class="ftr__bot"><span>&copy; <span data-year>2026</span> Giselle Homes Limited. All rights reserved.</span><span>Prices and availability are subject to confirmation. Some images are virtually staged or visualised.</span></div>
  </div>
</footer>
{'<script src="%sdata/listings.js?v=%s"></script>' % (root, V) if listings else ''}
<script src="{root}assets/js/site.js?v={V}"></script>
</body>
</html>
'''
    full = os.path.join(OUT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    open(full, 'w', encoding='utf-8').write(doc)


def phead(eyebrow, title, lede, crumbs=''):
    return f'''<section class="phead"><div class="wrap">{crumbs}<div class="phead__grid"><div><span class="eyebrow">{eyebrow}</span><h1 class="h1">{title}</h1></div><p class="lede rv">{lede}</p></div></div></section>'''


def cta(root):
    return f'''<section class="sec bg-green"><div class="wrap cta">
  <div class="rv"><span class="eyebrow">Be our client</span><h2 class="h1">Want to sell, purchase or <em>develop</em> property?</h2><p class="lede" style="margin-top:24px">Talk to us at your earliest convenience. Inspections are strictly by appointment.</p></div>
  <div class="cta__r rv">
    <a href="{WA}" target="_blank" rel="noopener"><span><small>WhatsApp</small><b>Message the team</b></span>{ARROW}</a>
    <a href="tel:{TEL1}"><span><small>Call</small><b>{PHONE1}</b></span>{ARROW}</a>
    <a href="mailto:enquiries@gisellehomes.com"><span><small>Email</small><b>enquiries@gisellehomes.com</b></span>{ARROW}</a>
    <a href="{root}contact-us/"><span><small>Visit</small><b>Lekki Phase 1, Lagos</b></span>{ARROW}</a>
  </div>
</div></section>'''


def quotes():
    return '<ul class="quotes">' + ''.join(f'<li class="rv"><p>&ldquo;{e(q)}&rdquo;</p><footer>{e(n)}<span>{e(r)}</span></footer></li>' for q, n, r in QUOTES) + '</ul>'


def ilist(arts, root):
    return '<div class="ilist">' + ''.join(
        f'<a class="rv" href="{root}blog-posts/{a["slug"]}/"><time datetime="{a["date"]}">{fmt_date(a["date"])}</time><div><b>{e(a["title"])}</b><p>{e(a["excerpt"])}</p></div><span>{max(1, round(a["words"] / 220))} min read</span></a>'
        for a in arts) + '</div>'


# ---------------------------------------------------------------- HOME
def home():
    r = ''
    svc = ''.join(f'<li class="rv"><span class="n">{i + 1:02d}</span><div><b>{e(t)}</b><p>{e(d)}</p></div></li>' for i, (t, d) in enumerate(SERVICES))
    ld = json.dumps({"@context": "https://schema.org", "@type": "RealEstateAgent", "name": "Giselle Homes Limited", "url": SITE, "logo": SITE + "assets/img/icon-512.png", "image": SITE + "assets/img/og.jpg", "slogan": "Think Luxury. Think Giselle Homes.", "email": "enquiries@gisellehomes.com", "telephone": TEL1, "address": {"@type": "PostalAddress", "streetAddress": "Beulah Land Plaza, Plot 9, Block 113 Lekki-Epe Expressway, Lekki Phase 1", "addressLocality": "Lagos", "addressCountry": "NG"}, "sameAs": [INSTA]})
    body = f'''<section class="hero">
  <div class="hero__media"><img src="assets/img/hero-poster.jpg?v={V}" alt="Waterfront pool terrace of a villa on Banana Island, Lagos, at golden hour" fetchpriority="high"><video data-src="assets/video/hero.mp4?v={V}" muted loop playsinline preload="none" aria-hidden="true"></video></div>
  <div class="hero__in"><div class="wrap hero__grid">
    <div><span class="eyebrow">Lagos &middot; Abuja &middot; London</span><h1 class="display">Think Luxury. Think <em>Giselle Homes.</em></h1><p class="hero__sub">Nigeria&rsquo;s most trusted real estate company. Homes, land and commercial property in the addresses that matter.</p>
      <div class="hero__cta"><a class="btn btn--brass" href="property-listing/">View properties {ARROW}</a><a class="btn btn--light" href="{WA}" target="_blank" rel="noopener">Book a private inspection</a></div></div>
    <a class="hero__card" href="property/?id=banana-island-waterfront-villa"><span class="k">In this film</span><b>Ayora Stratongate Quays, Banana Island</b><span>Waterfront six-bedroom villa</span><span class="p"><span>$5 Million</span>{ARROW.replace('<svg', '<svg width="16" height="16"')}</span><span class="n">Virtually staged to show the intended finish.</span></a>
  </div></div>
</section>

<section class="sec"><div class="wrap intro">
  <div class="rv"><span class="eyebrow">Giselle Homes</span><p class="statement">At Giselle Homes, we go beyond transactions. We build lasting partnerships.</p>
    <p class="lede" style="margin-top:26px">With deep market expertise, strategic insights, and a commitment to excellence, we help clients navigate the complexities of real estate with confidence.</p>
    <p style="margin-top:34px"><a class="link" href="about-us/">Our story {ARROW}</a></p></div>
  <ul class="trio">
    <li class="rv"><span class="n">01</span><div><b>Luxury Properties</b><p>Our listings primarily feature luxurious properties.</p></div></li>
    <li class="rv"><span class="n">02</span><div><b>Competitive Price</b><p>Whilst luxurious in every sense of the word, the prices are competitive.</p></div></li>
    <li class="rv"><span class="n">03</span><div><b>Long-Term Investment</b><p>Real estate is always a long term investment.</p></div></li>
  </ul>
</div></section>

<section class="sec bg-paper"><div class="wrap">
  <div class="shead"><div class="rv"><span class="eyebrow">The portfolio</span><h2 class="h2">Selected properties, <em>for sale and to let</em></h2></div>
    <div class="shead__r rv"><p class="lede">Giselle Homes always has new property listings. A selection from the current portfolio is shown here.</p><a class="link" href="property-listing/">All <span data-count></span> properties {ARROW}</a></div></div>
  <div class="pgrid pgrid--feat" data-featured><noscript><p>Please call {PHONE1} for our current listings.</p></noscript></div>
</div></section>

<section class="sec bg-green"><div class="wrap">
  <div class="shead"><div class="rv"><span class="eyebrow">By location</span><h2 class="h2">Where we are <em>currently instructed</em></h2></div><div class="shead__r rv"><p class="lede">Choose a location to see what is available there today.</p></div></div>
  <div class="locs"><div class="locs__list rv" data-locs></div><div class="locs__view rv" data-locs-view></div></div>
</div></section>

<section class="feat">
  <img src="assets/img/madison-poster.jpg" alt="A street of homes in Madison Garden Estate at dusk" loading="lazy">
  <video muted loop playsinline preload="none" data-src="assets/video/madison.mp4?v={V}" aria-hidden="true"></video>
  <div class="wrap feat__in rv"><span class="eyebrow">A Giselle Homes project</span><h2 class="h2">Madison Garden Estate</h2>
    <p class="lede">Prime residential land in a gated estate on Chevron Drive, Lekki. Fully dry land, ready for immediate construction.</p>
    <div class="feat__facts"><div><b>648 sqm</b>Plot size</div><div><b>Chevron Drive</b>Lekki, Lagos</div><div><b>Deed of Assignment</b>Registered title</div></div>
    <div class="hero__cta" style="margin-top:0"><a class="btn btn--brass" href="property/?id=madison-garden-estate">View the listing {ARROW}</a><a class="btn btn--light" href="https://madisongardenestate.com" target="_blank" rel="noopener">Visit the estate website</a></div></div>
</section>

<section class="sec"><div class="wrap">
  <div class="shead"><div class="rv"><span class="eyebrow">What we do</span><h2 class="h2">Integrated real estate <em>services</em></h2></div><div class="shead__r rv"><p class="lede">Talk to us about your real estate investment requirements.</p><a class="link" href="services/">Services in detail {ARROW}</a></div></div>
  <ul class="svc">{svc}</ul>
</div></section>

<section class="sec bg-stone"><div class="wrap ceo">
  <div class="ceo__ph rv"><img src="assets/img/ceo-2.webp" alt="Millicent Duru, Chief Executive Officer of Giselle Homes" loading="lazy"></div>
  <div class="rv"><span class="eyebrow">Leadership</span>
    <blockquote>&ldquo;I have built my reputation by emphasizing our core values of Trust, Respect, Integrity and Commitment. These are the standards I work by, and the promises I make to my Investors and Developers.&rdquo;</blockquote>
    <cite>Millicent Duru<span>Chief Executive Officer</span></cite>
    <p style="margin-top:34px"><a class="link" href="about-us/#leadership">Meet our CEO {ARROW}</a></p></div>
</div></section>

<section class="sec bg-ink"><div class="wrap">
  <div class="shead"><div class="rv"><span class="eyebrow">In their words</span><h2 class="h2">What clients say</h2></div><div></div></div>
  {quotes()}
</div></section>

<section class="sec"><div class="wrap">
  <div class="shead"><div class="rv"><span class="eyebrow">Insights</span><h2 class="h2">Notes on property, <em>land and law</em></h2></div><div class="shead__r rv"><a class="link" href="blog-posts/">All insights {ARROW}</a></div></div>
  {ilist(ARTS[:4], r)}
</div></section>
{cta(r)}'''
    page('index.html', "Giselle Homes | Luxury real estate in Lagos, Abuja and London", "Giselle Homes is Nigeria's most trusted real estate company: luxury homes, land and commercial property for sale and to let in Ikoyi, Banana Island, Victoria Island, Lekki, Abuja and London.", body, r, over=True, listings=True, extra_head='<link rel="preload" as="image" href="assets/img/hero-poster.jpg?v=%s">\n<script type="application/ld+json">%s</script>\n' % (V, ld))


# ---------------------------------------------------------------- PROPERTIES
def properties():
    r = '../'
    chips = lambda f, items: ''.join(f'<button class="chip" type="button" data-f="{f}" data-v="{v}" aria-pressed="false">{t}</button>' for v, t in items)
    body = phead('The portfolio', 'Properties', 'Homes, land and commercial property for sale and to let. Inspections are strictly by appointment.') + f'''
<div class="fbar"><div class="wrap fbar__in">
  <div class="fgroup" role="group" aria-label="Status">{chips('status', [('all', 'All'), ('sale', 'For sale'), ('rent', 'For rent'), ('shortlet', 'Short let')])}</div>
  <div class="fgroup" role="group" aria-label="Type">{chips('type', [('all', 'Any type'), ('residential', 'Residential'), ('commercial', 'Commercial'), ('land', 'Land')])}</div>
  <label class="skip" for="region">Location</label><select id="region" data-region aria-label="Location"></select>
  <span class="fcount" data-fcount></span>
</div></div>
<section class="sec--tight sec"><div class="wrap"><div class="pgrid" data-grid><noscript><p>Please call {PHONE1} for our current listings.</p></noscript></div></div></section>
{cta(r)}'''
    page('property-listing/index.html', 'Properties for sale and to let | Giselle Homes', 'Current Giselle Homes listings: luxury homes, apartments, land and commercial property in Ikoyi, Banana Island, Victoria Island, Lekki, Abuja and London.', body, r, current='property-listing/', listings=True)
    page('property/index.html', 'Property | Giselle Homes', 'Property details from Giselle Homes.', '<div data-property><section class="phead"><div class="wrap"><span class="eyebrow">Properties</span><h1 class="h1">Loading property&hellip;</h1><noscript><p class="lede">Please call %s for details of this property.</p></noscript></div></section></div>' % PHONE1, r, current='property-listing/', listings=True)


# ---------------------------------------------------------------- SERVICES
def services():
    r = '../'
    rows = ''.join(f'<li class="rv"><span class="n">{i + 1:02d}</span><b>{e(t)}</b><p>{e(d)}</p></li>' for i, (t, d) in enumerate(SERVICES))
    ben = ''.join(f'<li class="rv"><span class="n">{i + 1:02d}</span><b>{e(t)}</b><p>{e(d)}</p></li>' for i, (t, d) in enumerate(BENEFITS))
    body = phead('What we do', 'Our <em>services</em>', 'Giselle Homes Limited is a leading provider of integrated real estate, engineering, procurement, maintenance, and project management services.') + f'''
<figure class="band"><img src="{r}assets/img/listings/bourdillon-2.webp" alt="Living room of a six-bedroom home off Bourdillon Road, Ikoyi" style="object-position:50% 62%"><figcaption>Off Bourdillon Road, Ikoyi &middot; virtually staged</figcaption></figure>
<section class="sec"><div class="wrap">
  <div class="shead"><div class="rv"><span class="eyebrow">Eight disciplines</span><h2 class="h2">From first advice to <em>long-term management</em></h2></div><div class="shead__r rv"><p class="lede">We partner with clients in both government and private sectors worldwide, delivering tailored solutions for their most challenging capital projects.</p></div></div>
  <ul class="svc svc--rows">{rows}</ul>
</div></section>
<section class="sec bg-paper"><div class="wrap">
  <div class="shead"><div class="rv"><span class="eyebrow">The benefits</span><h2 class="h2">Why clients <em>work with us</em></h2></div><div class="shead__r rv"><p class="lede">Working with Giselle Homes for your residential, commercial and even industrial needs brings immeasurable benefits, three of which are highlighted here.</p></div></div>
  <ul class="cols3">{ben}</ul>
</div></section>
<section class="sec bg-ink"><div class="wrap">
  <div class="shead"><div class="rv"><span class="eyebrow">In their words</span><h2 class="h2">What clients say</h2></div><div></div></div>
  {quotes()}
</div></section>
{cta(r)}'''
    page('services/index.html', 'Services | Giselle Homes', 'Real estate advisory, sales of residential, luxury and commercial property, property development, renovation, joint ventures, land acquisition and facility management.', body, r, current='services/')


# ---------------------------------------------------------------- ABOUT
def about():
    r = '../'
    body = phead('About us', 'Our story and <em>corporate profile</em>', 'Giselle Homes. Nigeria&rsquo;s most trusted real estate company.') + f'''
<figure class="band"><img src="{r}assets/img/listings/banana-island-3.webp" alt="Waterfront living room on Banana Island with a view across the lagoon" style="object-position:50% 70%"><figcaption>Banana Island, Ikoyi &middot; virtually staged</figcaption></figure>
<section class="sec"><div class="wrap split">
  <div class="rv"><span class="eyebrow">Corporate profile</span><h2 class="h2">From a one-person operation to a <em>dynamic organization</em></h2>
    <div class="stats"><div><b>11</b><span>Staff members</span></div><div><b>25</b><span>Freelancers</span></div></div></div>
  <div class="split__body rv">
    <p>Giselle Homes Limited was founded with a commitment to delivering professional real estate services. Over the years, we have expanded our expertise to include real estate-related engineering, procurement, maintenance, and project management services across diverse industries worldwide.</p>
    <p>From a one-person operation, we have grown into a dynamic organization with a dedicated team of 11 staff members and 25 freelancers. We collaborate with both government and private sector clients to design, build, and maintain some of the most complex and challenging capital projects.</p>
    <p>Recognizing that every transaction is unique, our team continuously develops innovative methods, cutting-edge technology, and efficient management systems to ensure the best possible outcomes for our clients. While we are a results-driven organization, we remain deeply committed to honesty, integrity, and exceptional customer service.</p>
    <p>At Giselle Homes, we take pride in what we have built, and our achievements speak for themselves. As we look to the future, we remain dedicated to shaping the industry through innovation and delivering outstanding results for all who choose us as their trusted real estate and project management partner.</p>
  </div>
</div></section>
<section class="bg-green"><div class="duo">
  <div class="rv"><span class="eyebrow">Our vision</span><p>We strive to be real estate&rsquo;s torch bearer, outpacing our competition locally and outperforming your expectations globally.</p></div>
  <div class="rv"><span class="eyebrow">Our mission</span><p>To deliver homely real estate solutions that are comfortable, flexible, and tailored to you.</p></div>
</div></section>
<section class="sec bg-paper"><div class="wrap">
  <div class="shead"><div class="rv"><span class="eyebrow">Core values</span><h2 class="h2">The standards <em>we work by</em></h2></div><div></div></div>
  <ul class="cols3">
    <li class="rv"><span class="n">01</span><b>Integrity</b><p>We have a reputation we live up to: the most trusted real estate company in Nigeria.</p></li>
    <li class="rv"><span class="n">02</span><b>Performance</b><p>Giselle Homes Limited is committed to rendering continuous high standards in the real estate sub-sector.</p></li>
    <li class="rv"><span class="n">03</span><b>Professionalism</b><p>Expertise and mediocrity do not mix. Expect a professional approach on time, all the time with Giselle Homes Limited.</p></li>
  </ul>
</div></section>
<section class="sec bg-stone" id="leadership"><div class="wrap ceo" style="align-items:start">
  <div class="ceo__ph rv" style="position:sticky;top:110px"><img src="{r}assets/img/ceo-2.webp" alt="Millicent Duru, Chief Executive Officer of Giselle Homes" loading="lazy"></div>
  <div class="rv"><span class="eyebrow">Meet our CEO</span><h2 class="h2" style="margin-top:20px">Millicent Duru</h2><p class="small" style="margin-top:8px;letter-spacing:.2em;text-transform:uppercase;font-weight:600">Chief Executive Officer</p>
    <div class="split__body" style="margin-top:28px">
      <p style="font-family:var(--serif);font-size:clamp(1.35rem,2vw,1.75rem);line-height:1.3;color:var(--ink)">Millicent Duru is a seasoned real estate professional with over two decades of experience, leveraging her expertise to deliver exceptional results.</p>
      <p>I am a Real Estate Investment Specialist/Consultant, always sourcing for unique property investment opportunities that deliver for investors: from luxury 5 Star Boutique Hotels to centrally located fully managed student properties; off plan property deals, all thoroughly researched.</p>
      <p>I work with clients with many different real estate needs. My vast experience and knowledge give me the advantage when negotiating or locating properties and I have built my reputation by emphasizing our core values of Trust, Respect, Integrity and Commitment. These are the standards I work by, and the promises I make to my Investors and Developers.</p>
      <p>My area of expertise ranges from negotiating and structuring of deals like Joint Venture Transactions, Mergers and Acquisitions (M&amp;A), International Procurement from a wide array of industries including oil and gas, energy and real estate.</p>
      <p>I have an MBA from the University of Wales and a BA (Hons) in Marketing from the University of Glamorgan, Wales, United Kingdom.</p>
      <p>Beyond my academic and career interests, I have always been passionate about projects that improve the quality of people&rsquo;s lives and ensure high returns on investment.</p>
      <p>I am open to new opportunities from any industry on a global scale and encourage you to contact me at any time.</p>
    </div>
    <dl class="facts" style="margin-top:30px"><div><dt>Member</dt><dd>Chartered Management Institute, UK</dd></div><div><dt>Member</dt><dd>Chartered Institute for IT (BCS), UK</dd></div><div><dt>Member</dt><dd>International Business Executive (IBD)</dd></div></dl>
  </div>
</div></section>
<section class="sec--tight sec"><div class="wrap"><div class="ilist">
  <a class="rv" href="{r}environment-and-safety/"><time>Policy</time><div><b>Environment, Health, Safety and Quality</b><p>Our environmental and safety policy statement.</p></div><span>Read</span></a>
  <a class="rv" href="{r}vacancies/"><time>Careers</time><div><b>Vacancies</b><p>We are always on the lookout for highly skilled, enthusiastic and dedicated people.</p></div><span>Read</span></a>
</div></div></section>
{cta(r)}'''
    page('about-us/index.html', 'About us | Giselle Homes', 'The story, corporate profile, vision, mission and leadership of Giselle Homes Limited, led by CEO Millicent Duru.', body, r, current='about-us/')

    env = phead('Policy', 'Environment, Health, Safety <em>and Quality</em>', 'A commitment to cleanness and safety.') + f'''<section class="sec"><div class="wrap"><div class="prose rv">
<h2>Environmental and Safety Policy</h2>
<p>We take the issue of Environment, Health, Safety and Quality very seriously. Our policy states:</p>
<p>Giselle Homes Limited will provide and maintain a safe, pollution-free and healthy working environment by complying with all applicable statutory guidelines, regulations and laws. To this end, all employees, contractors, and customers shall be adequately trained to ensure that they work safely in their respective functions and to protect the environment.</p>
<p>All employees and contractors are responsible for protecting the environment, health and safety of workers, customers and the community in which the company does business according to this policy.</p>
<p>This policy shall be applicable to all employees, contractors, visitors and customers. All incidents, near misses and potential hazards that might lead to injuries to personnel or damage to equipment and the environment must be reported immediately to the nearest representative.</p>
<p>We are committed to sound performance in all aspects of our business including a safe and clean environment. Our commitment helps prevent injury and protects all from work hazards and occupational diseases during the performance of work activities.</p>
</div></div></section>{cta(r)}'''
    page('environment-and-safety/index.html', 'Environment and safety | Giselle Homes', 'The Environment, Health, Safety and Quality policy statement of Giselle Homes Limited.', env, r)

    vac = phead('Careers', 'Vacancies', 'This is a great place to work.') + f'''<section class="sec"><div class="wrap"><div class="prose rv">
<p>At Giselle Homes Limited, we are always on the lookout for highly skilled, enthusiastic and dedicated people who can contribute to our continuing success. We understand that to a large extent, the ability of a company to be successful depends greatly on human resources. As we are a company positioned for the future, we attract, develop, motivate and retain individuals who have the required skills and knowledge to join hands with us in facing this great future.</p>
<p>We have a Performance Management System that helps to develop our people and ensure performing individuals are adequately rewarded.</p>
<p>We are currently looking for engineers in Abuja. Interested applicants should please send their CVs to <a href="mailto:info@gisellehomes.com">info@gisellehomes.com</a>.</p>
</div></div></section>{cta(r)}'''
    page('vacancies/index.html', 'Vacancies | Giselle Homes', 'Careers and current vacancies at Giselle Homes Limited.', vac, r)


# ---------------------------------------------------------------- INSIGHTS
def insights():
    r = '../'
    body = phead('Insights', 'Notes on property, <em>land and law</em>', 'Guidance from Giselle Homes on buying, owning and managing property in Nigeria.') + f'''
<section class="sec--tight sec"><div class="wrap">{ilist(ARTS, r)}</div></section>{cta(r)}'''
    page('blog-posts/index.html', 'Insights | Giselle Homes', 'Articles from Giselle Homes on land use and property rights, property management, insurance, investment and home ownership in Nigeria.', body, r, current='blog-posts/')
    for i, a in enumerate(ARTS):
        rr = '../../'
        more = [x for x in ARTS if x['slug'] != a['slug']][i % 3: i % 3 + 3] or ARTS[:3]
        crumbs = f'<nav class="crumbs" aria-label="Breadcrumb" style="margin-bottom:26px"><a href="{rr}">Home</a><span>/</span><a href="{rr}blog-posts/">Insights</a></nav>'
        body = f'''<section class="phead"><div class="wrap">{crumbs}<span class="eyebrow">{fmt_date(a["date"])}</span><h1 class="h1" style="max-width:20ch">{e(a["title"])}</h1></div></section>
<section class="sec--tight sec"><div class="wrap art">
  <aside><div><b>Published</b>{fmt_date(a["date"])}</div><div><b>Reading time</b>{max(1, round(a["words"] / 220))} minutes</div><div><b>By</b>Giselle Homes</div></aside>
  <article class="prose">{a["body"].replace("{{ROOT}}", rr)}</article>
</div></section>
<section class="sec bg-paper"><div class="wrap"><div class="shead"><div><span class="eyebrow">Keep reading</span><h2 class="h2">More insights</h2></div><div class="shead__r"><a class="link" href="{rr}blog-posts/">All insights {ARROW}</a></div></div>{ilist(more, rr)}</div></section>{cta(rr)}'''
        page(f'blog-posts/{a["slug"]}/index.html', a['title'] + ' | Giselle Homes', a['excerpt'], body, rr, current='blog-posts/')


# ---------------------------------------------------------------- CONTACT
def contact():
    r = '../'
    body = phead('Contact us', 'Get in <em>touch</em>', 'Please leave us a message. Inspections are strictly by appointment.') + f'''
<section class="sec"><div class="wrap contact">
  <dl class="cinfo rv">
    <div><dt>Address</dt><dd>{ADDRESS}</dd></div>
    <div><dt>Telephone</dt><dd><a href="tel:{TEL1}">{PHONE1}</a><br><a href="tel:{TEL2}">{PHONE2}</a></dd></div>
    <div><dt>Sales enquiries</dt><dd><a href="tel:+2348037116499">+234 803 711 6499</a><br><a href="tel:+2348160272244">+234 816 027 2244</a></dd></div>
    <div><dt>Email</dt><dd><a href="mailto:enquiries@gisellehomes.com">enquiries@gisellehomes.com</a></dd></div>
    <div><dt>Follow</dt><dd><a href="{INSTA}" target="_blank" rel="noopener">Instagram @gisellehomes</a>{SOCIAL}</dd></div>
  </dl>
  <form class="form rv" data-form>
    <h2>Send an enquiry</h2><p class="small">Your message opens in WhatsApp or your email app, ready to send. Nothing is stored on this website.</p>
    <div class="fgrid">
      <div class="field"><label for="f-name">Name</label><input id="f-name" name="name" autocomplete="name" required></div>
      <div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel"></div>
      <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email"></div>
      <div class="field"><label for="f-int">I am interested in</label><select id="f-int" name="interest"><option>Buying a property</option><option>Renting a property</option><option>Selling or letting my property</option><option>Land</option><option>Commercial property</option><option>Development or joint venture</option><option>Facility management</option><option>Something else</option></select></div>
      <div class="field field--full"><label for="f-msg">Message</label><textarea id="f-msg" name="message" required></textarea></div>
    </div>
    <div class="form__btns"><button class="btn btn--solid" type="submit">Send on WhatsApp</button><button class="btn" type="button" data-mail>Send by email</button></div>
  </form>
</div></section>
<div class="map"><iframe title="Map showing Beulah Land Plaza, Lekki Phase 1, Lagos" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Beulah+Land+Plaza,+Lekki-Epe+Expressway,+Lekki+Phase+1,+Lagos&output=embed"></iframe></div>'''
    page('contact-us/index.html', 'Contact | Giselle Homes', 'Contact Giselle Homes: Beulah Land Plaza, Lekki Phase 1, Lagos. Telephone 0809 176 4222, email enquiries@gisellehomes.com.', body, r, current='contact-us/')


def extras():
    body = phead('404', 'This page has <em>moved</em>', 'The page you were looking for is not here. Our current portfolio and contact details are a click away.') + '<section class="sec"><div class="wrap" style="display:flex;gap:14px;flex-wrap:wrap"><a class="btn btn--solid" href="/property-listing/">View properties</a><a class="btn" href="/">Home</a><a class="btn" href="/contact-us/">Contact</a></div></section>'
    page('404.html', 'Page not found | Giselle Homes', 'Page not found.', body, '/')
    urls = ['', 'property-listing/', 'services/', 'about-us/', 'blog-posts/', 'contact-us/', 'environment-and-safety/', 'vacancies/'] + ['blog-posts/%s/' % a['slug'] for a in ARTS]
    today = datetime.date.today().isoformat()
    open(os.path.join(OUT, 'sitemap.xml'), 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join('<url><loc>%s%s</loc><lastmod>%s</lastmod></url>\n' % (SITE, u, today) for u in urls) + '</urlset>\n')
    open(os.path.join(OUT, 'robots.txt'), 'w').write('User-agent: *\nAllow: /\nSitemap: %ssitemap.xml\n' % SITE)
    old_listings = {
        'london-short-let-apartment-available-this-summer': 'london-short-let-maisonette', 'madison-garden-estate': 'madison-garden-estate',
        'exquisite-commercial-property-on-6-floors': 'commercial-property-six-floors', 'for-sale-exceptional-off-plan-project-jd-court': 'jd-court-victoria-island',
        'fantastic-off-plan-apartments-in-victoria-island': 'victoria-island-off-plan-apartments', 'a-newly-renovated-functional-hotel-for-sale': 'lekki-functional-hotel',
        'strategic-commercial-property-off-adeola-odeku': 'strategic-commercial-property-ajose-adeogun', 'a-block-of-apartment-for-lease-in-maitama': 'maitama-apartment-block',
        'commercial-property-directly-on-admiralty-way': 'admiralty-way-commercial-property', 'commercial-property-directly-on-admiralty-way-2': 'admiralty-way-commercial-property'}
    ht = ['# Giselle Homes static site', 'ErrorDocument 404 /404.html', 'DirectoryIndex index.html', '', '<IfModule mod_rewrite.c>', 'RewriteEngine On',
          '# old WordPress addresses -> new pages']
    for o, n in old_listings.items():
        ht.append('RewriteRule ^%s/?$ /property/?id=%s [R=301,L]' % (o, n))
    for a in ARTS:
        ht.append('RewriteRule ^%s/?$ /blog-posts/%s/ [R=301,L]' % (a['slug'], a['slug']))
    ht += ['RewriteRule ^category/properties/lease/?$ /property-listing/?status=rent [R=301,L]', 'RewriteRule ^category/properties/sale/?$ /property-listing/?status=sale [R=301,L]',
           'RewriteRule ^category/properties/?$ /property-listing/ [R=301,L]', 'RewriteRule ^category/ /blog-posts/ [R=301,L]', 'RewriteRule ^property-list/?$ /property-listing/ [R=301,L]',
           'RewriteRule ^(blog|home)/?$ / [R=301,L]', '</IfModule>', '',
           '<IfModule mod_headers.c>', '<FilesMatch "\\.(html|js)$">', 'Header set Cache-Control "no-cache"', '</FilesMatch>',
           '<FilesMatch "\\.(webp|jpg|jpeg|png|svg|woff2|mp4|css)$">', 'Header set Cache-Control "public, max-age=2592000"', '</FilesMatch>', '</IfModule>', '']
    open(os.path.join(OUT, '.htaccess'), 'w').write('\n'.join(ht))


if __name__ == '__main__':
    home(); properties(); services(); about(); insights(); contact(); extras()
    print('built', len(ARTS), 'articles')
