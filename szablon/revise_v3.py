from pathlib import Path
from bs4 import BeautifulSoup
p=Path('/mnt/data/warung-sumatra-v3/prototype')
AS='../assets/svg/botanical/'
def add(soup,parent,classes,img,extra=''):
    el=soup.new_tag('img',src=img)
    el['class']=classes.split()
    el['alt']=''
    el['aria-hidden']='true'
    if extra:el['style']=extra
    parent.insert(0,el)
    return el

def name_badge(soup,href,brand,name):
    a=soup.new_tag('a',href=href)
    a['class']=['brand-action','brand-'+brand]
    a['target']='_blank';a['rel']='noopener noreferrer';a['aria-label']=name
    im=soup.new_tag('img',src=('../assets/brand/pyszne-pl-original.png' if brand=='pyszne' else '../assets/brand/'+brand+'.svg'))
    im['alt']='';im['aria-hidden']='true'
    a.append(im)
    tx=soup.new_tag('span'); tx.string=name;a.append(tx)
    return a

for filename in ['index','menu']:
    soup=BeautifulSoup((p/f'{filename}.html').read_text(), 'html.parser')
    head=soup.find('head')
    # Use local font names and OS fonts, no network dependencies
    hdr=soup.select_one('.brand-wordmark')
    if hdr:
        hdr['class'].append('brand-wordmark-v3')
    if filename=='index':
        hero=soup.select_one('.chapter-hero')
        for cl,img in [
            ('deco deco-hero-banana','../assets/illustrations/banana-rainforest-foliage.png'),
            ('deco deco-hero-palm',AS+'palm-frond.svg'),
            ('deco deco-hero-canopy',AS+'rainforest-canopy.svg'),
            ('deco deco-hero-batik',AS+'minangkabau-tapestry.svg'),
            ('deco deco-hero-rafflesia',AS+'rafflesia-sumatra.svg')]:add(soup,hero,cl,img)
        story=soup.select_one('.chapter-story')
        for cl,img in [('deco deco-story-banana',AS+'banana-leaves.svg'),('deco deco-story-spices',AS+'turmeric-galangal.svg'),('deco deco-story-flower',AS+'frangipani.svg'),('deco deco-story-fern',AS+'fern-frond.svg')]:add(soup,story,cl,img)
        specialties=soup.select_one('.chapter-specialties')
        for cl,img in [('deco deco-specialties-fern',AS+'fern-frond.svg'),('deco deco-specialties-chilies',AS+'red-chilies.svg'),('deco deco-specialties-batik',AS+'minangkabau-tapestry.svg')]:add(soup,specialties,cl,img)
        ritual=soup.select_one('.ritual-sticky')
        for cl,img in [('deco deco-ritual-lemongrass',AS+'lemongrass-bundle.svg'),('deco deco-ritual-star',AS+'star-anise.svg'),('deco deco-ritual-chili',AS+'red-chilies.svg'),('deco deco-ritual-pepper',AS+'pepper-vine.svg')]:add(soup,ritual,cl,img)
        explore=soup.select_one('.chapter-explore')
        for cl,img in [('deco deco-explore-banana',AS+'banana-leaves.svg'),('deco deco-explore-raf',AS+'rafflesia-sumatra.svg'),('deco deco-explore-batik',AS+'minangkabau-tapestry.svg')]:add(soup,explore,cl,img)
        visit=soup.select_one('.chapter-visit')
        for cl,img in [('deco deco-visit-banana','../assets/illustrations/banana-rainforest-foliage.png'),('deco deco-visit-lemon',AS+'lemongrass-bundle.svg'),('deco deco-visit-flower',AS+'frangipani.svg')]:add(soup,visit,cl,img)
        # Add light story ingredient callout anchored to chapter
        call=soup.new_tag('div');call['class']=['ingredient-story-card'];call['aria-hidden']='true'
        call.append(soup.new_tag('img',src=AS+'lemongrass-bundle.svg',alt=''))
        t=soup.new_tag('span');t.string='TRAWA CYTRYNOWA · GALANGAL · CHILI';call.append(t)
        story.append(call)
    else:
        menu_hero=soup.select_one('.menu-hero')
        for cl,img in [('deco deco-menu-banana','../assets/illustrations/banana-rainforest-foliage.png'),('deco deco-menu-fern',AS+'palm-frond.svg'),('deco deco-menu-lemongrass',AS+'lemongrass-bundle.svg'),('deco deco-menu-chilies',AS+'red-chilies.svg'),('deco deco-menu-anise',AS+'star-anise.svg'),('deco deco-menu-batik',AS+'minangkabau-tapestry.svg')]:add(soup,menu_hero,cl,img)
        caption=soup.new_tag('div');caption['class']=['menu-herb-caption'];caption.string='NASZA KUCHNIA · AROMATY SUMATRY';menu_hero.append(caption)
        names={'bakmie':('banana-leaves.svg','elem-banana'),'nasi':('lemongrass-bundle.svg','elem-lemon'),'dania':('turmeric-galangal.svg','elem-turmeric'),'zupy':('star-anise.svg','elem-anise'),'przystawki':('red-chilies.svg','elem-chili'),'tempura':('fern-frond.svg','elem-fern'),'napoje':('frangipani.svg','elem-flower')}
        for cat,(file,cl) in names.items():
            section=soup.find('section',{'id':cat});
            if not section:continue
            add(soup,section,'menu-section-illustration '+cl,AS+file)
            # graceful category graphic overlaid in heading
            title=section.select_one('.menu-section-title')
            if title:
                ornament=soup.new_tag('img',src=AS+'minangkabau-tapestry.svg',alt='')
                ornament['class']=['menu-title-motif'];ornament['aria-hidden']='true';title.append(ornament)
        # spice gallery overlay for menu decoration in first category, without altering menu prices
        extra=soup.new_tag('div');extra['class']=['menu-herb-interlude'];extra['aria-hidden']='true'
        for file,lab in [('lemongrass-bundle.svg','SEREH'),('red-chilies.svg','CABAI'),('turmeric-galangal.svg','KUNYIT')]:
            it=soup.new_tag('div');im=soup.new_tag('img',src=AS+file,alt='');sp=soup.new_tag('span');sp.string=lab;it.extend([im,sp]);extra.append(it)
        after=soup.find('section',{'id':'nasi'})
        if after:after.insert_after(extra)
    # Update all social marks with branded icons, preserving original links
    for a in soup.select('.social-links a'):
        mark=a.find('img');label=a.get('aria-label')
        path={'Instagram':'instagram.svg','Facebook':'facebook.svg','WhatsApp':'whatsapp.svg','Uber Eats':'ubereats.svg','Pyszne.pl':'pyszne-pl-original.png'}.get(label)
        if path and mark:
            mark['src']='../assets/brand/'+path
            a['class']=a.get('class',[])+['social-brand','social-brand-'+label.lower().replace(' ','-').replace('.','')]
            sp=soup.new_tag('span');sp.string=label;a.append(sp)
    # Add a second, prominent row of actionable delivery links with real marks, avoiding icon-only ambiguity
    social=soup.select_one('.social-line')
    if social:
        row=soup.new_tag('div');row['class']=['social-brand-grid']
        urls={a.get('aria-label'):a.get('href') for a in social.select('a[aria-label]')}
        for name,brand in [('WhatsApp','whatsapp'),('Instagram','instagram'),('Facebook','facebook'),('Uber Eats','ubereats'),('Pyszne.pl','pyszne')]:
            if urls.get(name):row.append(name_badge(soup,urls[name],brand,name))
        social.append(row)
    # Footer decorative fern + original batik band
    foot=soup.select_one('.footer')
    for cl,img in [('deco deco-footer-fern',AS+'fern-frond.svg'),('deco deco-footer-batik',AS+'minangkabau-tapestry.svg')]:add(soup,foot,cl,img)
    (p/f'{filename}.html').write_text(str(soup))
print('HTML decorated; all existing content and navigation retained.')
