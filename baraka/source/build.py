#!/usr/bin/env python3
"""Builds index.html and menu.html from index.src.html and menu.txt. No dependencies."""
import re,html
from pathlib import Path
S=Path(__file__).parent;R=S.parent
BOOK='https://www.barakarestaurant.co.uk/book-a-table/'
LOGO=(R/'img/logo.svg').read_text().replace('<svg','<svg role="img" aria-label="Baraka"',1)
e=html.escape
BIG=[('About us','index.html#about','london'),('Menu','menu.html','mixedgrill'),('The restaurant','index.html#rooms','dining'),('Events','index.html#events','event'),('Gallery','index.html#gallery','bar'),('Online order','index.html#order','charcoal'),('Contact','index.html#contact','front')]
SMALL=[('Christmas','menu.html#christmas'),('Dessert','menu.html#dessert'),('Bar menu','menu.html#bar'),('Drinks','menu.html#drinks'),('Local delivery','index.html#order'),('360 tour','https://www.barakarestaurant.co.uk/360-degree/'),('Pay deposit','index.html#deposit'),('Join team','index.html#join'),('Feedback','index.html#feedback'),('Call 020 3984 3030','tel:+442039843030')]
def a(t,h,x=''):
    return f'<a href="{h}"{x}'+(' target="_blank" rel="noopener"' if h.startswith('http') else '')+f'>{t}</a>'
HEADER=f'''<header class="top"><a class="logo" href="index.html" aria-label="Baraka, home">{LOGO}</a>
<nav aria-label="Main">{a('Menu','menu.html')}{a('Restaurant','index.html#rooms')}{a('Events','index.html#events')}{a('Order','index.html#order')}{a('Contact','index.html#contact')}</nav>
{a('Book a table',BOOK,' class="btn"')}<button class="burger" aria-label="Open the full menu" aria-haspopup="dialog"><i></i><i></i></button></header>
<dialog class="over" aria-label="Site menu"><div class="list"><div class="bar"><span class="logo" style="width:150px">{LOGO}</span><button class="close">Close</button></div>
<ul class="big">{''.join('<li>'+a(t,h,f' data-p="{p}"')+'</li>' for t,h,p in BIG)}</ul>
<div class="small">{''.join(a(t,h) for t,h in SMALL)}</div></div>
<div class="pic" aria-hidden="true">{''.join(f'<img data-src="img/{p}-s.webp" data-k="{p}" alt="">' for _,_,p in BIG)}</div></dialog>'''
FOOTER=f'''<footer><div class="cols"><div><p>Unit 4, 1 Finsbury Avenue<br>Broadgate, London EC2M&nbsp;2PF</p><p style="margin-top:16px"><a href="tel:+442039843030">020 3984 3030</a><br><a href="mailto:info@barakarestaurant.co.uk">info@barakarestaurant.co.uk</a></p></div>
<ul>{''.join('<li>'+a(t,h)+'</li>' for t,h,_ in BIG)}</ul><ul>{''.join('<li>'+a(t,h)+'</li>' for t,h in SMALL[:5])}</ul><ul>{''.join('<li>'+a(t,h)+'</li>' for t,h in SMALL[5:9])}</ul></div>
<div class="mark">{LOGO}</div><small>Food may contain traces of allergens. Please ask the manager for full allergen information. Prices include VAT, and an optional 13.5% gratuity is added to the bill.</small></footer>
<div class="dock">{a('Call','tel:+442039843030')}{a('Menu','menu.html')}{a('Book a table',BOOK)}</div>'''
GAL=[('breakfast','Breakfast at Baraka'),('lambchop','Lamb chops with gravy'),('table','A corner table'),('beetroot','Beetroot and feta salad'),('aperatif','Turkish breakfast plate'),('copper','Meze in copper pans'),('penne','Vegetable penne'),('margarita','A mango cocktail'),('mixedgrill','Mixed grill'),('choccake','Chocolate cake'),('sucuk','Grilled sucuk'),('baklava','Baklava')]
from struct import unpack
def size(p):
    b=p.read_bytes()[:40];k=b[12:16]
    if k==b'VP8 ':w,h=unpack('<HH',b[26:30]);return w&16383,h&16383
    if k==b'VP8L':v=unpack('<I',b[21:25])[0];return (v&16383)+1,((v>>14)&16383)+1
    return int.from_bytes(b[24:27],'little')+1,int.from_bytes(b[27:30],'little')+1
def gal(k,t):
    s=R/f'img/{k}-s.webp';f=s if s.exists() else R/f'img/{k}.webp';w,h=size(f)
    return f'<button data-f="img/{k}.webp"><img src="img/{f.name}" width="{w}" height="{h}" loading="lazy" alt="{t}"></button>'
AMTS=''.join(a(t,'https://www.barakarestaurant.co.uk/deposit') for t in('£100','£150','£200','£250','£300','Other'))
def fill(t):
    for k,v in dict(LOGO=LOGO.replace('role="img" aria-label="Baraka"','aria-hidden="true"'),HEADER=HEADER,FOOTER=FOOTER,BOOK=BOOK,GALLERY=''.join(gal(*g) for g in GAL),AMTS=AMTS).items(): t=t.replace('{{%s}}'%k,v)
    return t

# dishes with a photo: menu name -> (image, cut out plate or plain photo)
PHOTOS={'Humus':('humus',1),'Grilled Sucuk':('sucuk',1),'Falafel':('falafel',1),'Kalamari':('kalamari',1),'Lentil Soup':('lentil',1),'Pirzola':('pirzola',1),'Tavuk Shish':('tavuk',1),'Yogurtlu Kofte':('kofte',1),'Mousakka':('mousakka',1),'Kazandibi':('kazandibi',1),'Chocolate Cake':('choccake',1),'Beetroot & Feta Salad':('beetroot',1),'Vegetable Penne':('penne',1),'Mixed Grill':('mixedgrill',0),'Baklava':('baklava',0)}
seen=set()

NAMES=dict(G='Gluten',D='Dairy',N='Nuts',V='Vegetarian',VF='Vegan')
menus=[]
for n,l in enumerate((S/'menu.txt').read_text().splitlines(),1):
    l=l.strip()
    if not l or l[0]=='#': continue
    p=[x.strip() for x in l.lstrip('=- ').split('|')]
    if l.startswith('=='): menus.append((p,[]))
    elif l.startswith('--'): menus[-1][1].append(((p+['',''])[:3],[]))
    else:
        p=(p+['']*3)[:4]
        assert all(t in NAMES for t in p[1].split()),f'line {n}: unknown tag in {l}'
        menus[-1][1][-1][1].append(p)
def price(v,lab=''):
    return f'<span>{e(v)}</span>' if v else '<span>&nbsp;</span>'
DRINK=re.compile('liquor|brandy|coffee|wine',re.I)
def dish(d,cols,drink=False):
    n,t,p,desc=d;ts=t.split();ps=p.split('/') if p else []
    g=f' <span class="g">'+' '.join(f'<abbr title="{NAMES[x]}">{x}</abbr>' for x in ts)+'</span>' if ts else ''
    pr=f'<span class="pr">{"".join(price(x) for x in ps)}</span>' if ps else ''
    ph=PHOTOS.get(n);th=id_=''
    if ph and p:
        th=f'<button class="th" data-p="{"plate-" if ph[1] else ""}{ph[0]}" aria-label="See the {e(n)}"><img src="img/t-{ph[0]}.webp" width="160" height="160" loading="lazy" alt=""></button>'
        if n not in seen: seen.add(n);id_=f' id="d-{ph[0]}"'
    return f'<li{id_}{" class=has" if th else ""} data-t="{'?' if drink else ' '.join(sorted(set(ts)|set(re.findall(r'[(]([GDN])[)]',desc))))}" data-s="{e((n+" "+desc).lower())}">{th}<div class="n"><h3>{e(n)}{g}</h3>{pr}</div>'+(f'<p class="d">{e(desc)}</p>' if desc else '')+'</li>'
def sec(s):
    (n,note,x),ds=s;cols=x.split('/') if x and x!='set' else [];multi=len(cols)>1
    if x!='set':
        for d in ds: assert d[2] and (len(d[2].split('/'))==max(1,len(cols))),f'{n}: {d}'
    c='<div class="cols" aria-hidden="true">'+''.join(f'<span>{e(i)}</span>' for i in cols)+'</div>' if multi else ''
    nt=note or (cols[0] if len(cols)==1 else '')
    return f'<section class="sec{" multi" if multi else ""}{" set" if x=="set" else ""}"><div><h2>{e(n)}</h2>'+(f'<p class="note">{e(nt)}</p>' if nt else '')+f'</div><div>{c}<ul>{"".join(dish(d,cols,bool(DRINK.search(n))) for d in ds)}</ul></div></section>'
tabs=''.join(f'<button role="tab" id="t-{m[0]}" aria-controls="{m[0]}" aria-selected="{str(i==0).lower()}">{e(m[1])}</button>' for i,(m,_) in enumerate(menus))
body=''.join(f'<div role="tabpanel" id="{m[0]}" aria-labelledby="t-{m[0]}"{" hidden" if i else ""}><p class="intro">{e(m[2])}</p>{"".join(sec(s) for s in ss)}</div>' for i,(m,ss) in enumerate(menus))
(R/'menu.html').write_text(f'''<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Menus | Baraka, Broadgate London</title><meta name="description" content="Baraka's à la carte, dessert, bar, drinks and Christmas menus with prices and allergens.">
<meta name="robots" content="noindex"><meta name="theme-color" content="#f4f3ef"><link rel="icon" href="img/icon.svg"><link rel="stylesheet" href="style.css"></head><body class="menupage">
<a class="skip" href="#main">Skip to content</a>
{HEADER}<main id="main"><div class="mhead"><h1>Menus</h1><p class="lede">Prices in pounds, VAT included. Tell us about any allergy before you order.</p></div>
<div class="tools"><div class="mtabs" role="tablist" aria-label="Menus">{tabs}</div>
<div class="filt"><input type="search" id="q" placeholder="Find a dish" aria-label="Find a dish or ingredient"><button data-f="veg" aria-pressed="false">Vegetarian</button><button data-f="VF" aria-pressed="false">Vegan</button><button data-f="G" aria-pressed="false">No gluten</button><button data-f="D" aria-pressed="false">No dairy</button><button data-f="N" aria-pressed="false">No nuts</button></div></div>
<div class="mbody">{body}<p class="none" role="status" hidden>Nothing on this menu matches. Clear a filter or try another menu.</p>
<p class="keys">G gluten, D dairy, N nuts, V vegetarian, VF vegan. Filters use the letters printed on our menu, including any marked accompaniment, and are a guide only: food may contain traces of allergens. Ask the manager for full allergen information or {a('open the allergen guide','https://www.barakarestaurant.co.uk/Menu/Food_Allergen_Menu.pdf')}. An optional 13.5% gratuity is added to the final bill. 125ml wine is available on request.</p></div></main>
{FOOTER}<dialog class="look" aria-label="Photo of the dish"><img alt=""><h2></h2><p></p><button data-x>Close</button></dialog><script src="site.js"></script></body></html>''')

# the long table on the homepage. Positions are in hundredths of the screen height: centre x, centre y, size, label b(elow) or r(ight)
PRICE={d[0]:d[2] for _,ss in menus for _,ds in ss for d in ds if d[2]}
SPOT=[('meze','Humus',74,37,52,'b'),('','Grilled Sucuk',122,26,33,'r'),('','Falafel',130,64,33,'r'),('','Kalamari',200,37,50,'b'),('','Beetroot & Feta Salad',246,26,33,'r'),('','Lentil Soup',254,64,33,'r'),
('','Pirzola',411,38,56,'b'),('','Tavuk Shish',460,26,33,'r'),('','Yogurtlu Kofte',468,64,33,'r'),('','Mousakka',541,37,50,'b'),('','Vegetable Penne',592,37,42,'b'),('','Kazandibi',712,26,33,'r'),('','Chocolate Cake',720,64,33,'r')]
PANEL=[('grill','Charcoal grill','Mixed Grill, '+PRICE['Mixed Grill'],'mixedgrill',304,70,'62%','d-mixedgrill'),('dessert','Dessert','Baklava, '+PRICE['Baklava'],'baklava',624,64,'44%','d-baklava'),('drinks','Drinks','Cocktails, Cappadocian wine, raki','margarita',772,64,'62%','drinks'),('bar','Bar menu','Nibbles, and boards to share','copper',837,64,'50%','bar')]
def spot(c,n,x,y,s,l):
    k=PHOTOS[n][0]
    return x-s/2,f'<a class="pl {l}"{f' data-c="{c}"' if c else ''} href="menu.html#d-{k}" draggable="false" style="--x:{x};--y:{y};--w:{s}"><img src="img/plate-{k}-s.webp" width="720" height="720" loading="lazy" alt="" draggable="false"><span><b>{e(n)}</b>{PRICE[n]}</span></a>'
def panel(c,h,p,k,x,w,pos,href):
    return x,f'<a class="pn" data-c="{c}" href="menu.html#{href}" draggable="false" style="--x:{x};--w:{w}"><img src="img/{k}.webp" srcset="img/{k}-s.webp 900w,img/{k}.webp 1800w" sizes="150vh" loading="lazy" alt="" draggable="false" style="object-position:{pos} 50%"><span><b>{h}</b>{p}</span></a>'
TABLE=''.join(h for _,h in sorted([spot(*s) for s in SPOT]+[panel(*p) for p in PANEL]))
xm=dict((m[0],s) for m,s in menus)['christmas']
def xmas(i):
    (n,note,_),ds=xm[i];_,ms=xm[i+1];n=n.split(',')[0]
    names=lambda q:', '.join(e(d[0]) for d in q)
    return f'<div><h3>{e(n)}</h3><b>{e(note)}</b><p><i>To start</i>{names(ds)}</p><p><i>Then</i>{names(ms)}</p></div>'
XMAS=xmas(0)+xmas(2)
(R/'index.html').write_text(fill((S/'index.src.html').read_text()).replace('{{TABLE}}',TABLE).replace('{{XMAS}}',XMAS))
print('built',sum(len(d) for _,ss in menus for _,d in ss),'lines')
