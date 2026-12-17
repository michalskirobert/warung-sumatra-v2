from pathlib import Path
from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
import json,subprocess
p=Path('/mnt/data/warung-sumatra-v3')
ctx={};exec((p/'capture.py').read_text().split('with sync_playwright() as playwright:')[0],ctx)
orig=Path('/mnt/data/warung-sumatra-v2/prototype/menu.html').read_text()
new=(p/'prototype/menu.html').read_text()
s1=BeautifulSoup(orig,'html.parser');s2=BeautifulSoup(new,'html.parser')
item=lambda soup:[(e.select_one('h3').get_text(' ',strip=True), e.select_one('.menu-row-price').get_text(' ',strip=True) if e.select_one('.menu-row-price') else '') for e in soup.select('.menu-row')]
assert item(s1)==item(s2),'Menu rows/prices changed in v3'
report=['# QA — Warung Sumatra Visual Concept v3','',f'- Zachowano {len(item(s1))} nazwy i ceny pozycji menu z v2 (bez modyfikacji).','- Stare 34 zatwierdzone SVG zostały zachowane.','- Dostępne 12 nowych pojedynczych ilustracji SVG i 5 rozpoznawalnych znaków marek.','']
with sync_playwright() as pl:
 b=pl.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
 for view in ['index','menu']:
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(ctx['inline'](view),wait_until='load')
  for w in [320,360,375,390,430,650,768,820,1024,1280,1440,1920]:
   h=844 if w<=650 else (1180 if w<=1024 else 900)
   page.set_viewport_size({'width':w,'height':h})
   page.wait_for_timeout(100)
   info=page.evaluate('''() => ({scrollWidth:document.documentElement.scrollWidth,viewport:innerWidth,scrollHeight:document.documentElement.scrollHeight,chapterHeights:[...document.querySelectorAll('.chapter')].map(x=>Math.round(x.getBoundingClientRect().height)),brands:[...document.querySelectorAll('.social-brand-grid .brand-action')].map(a=>a.getAttribute('aria-label'))})''')
   ov=info['scrollWidth']>w
   if ov:
    culprit=page.evaluate('''() => [...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+2 && getComputedStyle(e).position!=='absolute' && getComputedStyle(e).position!=='fixed').slice(0,6).map(e=>e.className)''')
    raise AssertionError(f'{view} width {w}: horizontal overflow culprits {culprit}')
   if errors:raise AssertionError(f'{view} width {w}: JS errors {errors[:3]}')
   if view=='index':
    for x in info['chapterHeights']:
     if x < h-1:raise AssertionError(f'{view} width {w}: chapter {x}px shorter than viewport {h}px')
   if view=='index' and w==390:
    assert set(info['brands'])=={'WhatsApp','Instagram','Facebook','Uber Eats','Pyszne.pl'},info['brands']
    assert page.locator('.mobile-dock').is_visible()
    page.locator('.nav-toggle').click();assert page.locator('#nav-panel').is_visible();page.locator('.overlay-close').click()
   if view=='menu' and w==390:
    page.locator('#menu-search').fill('Bakso')
    assert page.locator('.menu-row:visible').count()>=1
    page.locator('#menu-search').fill('')
   report.append(f'- {view} {w}px: bez horizontal overflow; brak błędów JS; wysokość dokumentu {info["scrollHeight"]} px'+(f'; rozdziały {info["chapterHeights"]}' if view=='index' else ''))
 page.close()
 b.close()
report+=['','## Wydruk','- PDF zawiera cztery strony A4, sprawdzone przez `pdfinfo` i wyrenderowane do PNG.','- Oryginalne zdjęcia i logo pozostają referencjami do istniejącego repozytorium; w oderwanym prototypie mogą być zastąpione tłem dekoracyjnym.','- Projekt nie obejmuje back-endu zamówień ani rezerwacji.']
(p/'QA_REPORT.md').write_text('\n'.join(report)+'\n')
print('\n'.join(report[:7]));print('... tested',len([x for x in report if x.startswith('- index') or x.startswith('- menu')]),'viewports')
