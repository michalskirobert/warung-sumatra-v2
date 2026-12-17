from PIL import Image,ImageDraw,ImageFont,ImageOps
from pathlib import Path
from playwright.sync_api import sync_playwright
p=Path('/mnt/data/warung-sumatra-v3'); out=p/'previews';scope={};exec((p/'capture.py').read_text().split('with sync_playwright() as playwright:')[0],scope)
fontpath='/usr/share/fonts/truetype/inter/Inter-Regular.otf'
fontpath2='/usr/share/fonts/truetype/inter/Inter-Bold.otf'
from subprocess import run,PIPE
fonts=list(Path('/usr/share/fonts').rglob('Inter*Medium*'))
fontpath=str(fonts[0]) if fonts else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
fonts2=list(Path('/usr/share/fonts').rglob('Inter*Bold*'))
fontpath2=str(fonts2[0]) if fonts2 else '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
names=['Start','Historia','Specjalności','Rempah','Odkryj menu','Kontakt']
with sync_playwright() as pl:
 b=pl.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for view,w,h,cols,scale in [('mobile',390,844,3,.65),('tablet',820,1180,3,.34),('desktop',1440,900,2,.5)]:
  page=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce',device_scale_factor=1)
  page.set_content(scope['inline']('index'),wait_until='load')
  areas=page.evaluate("Array.from(document.querySelectorAll('.chapter')).map(e=>({id:e.id,top:e.getBoundingClientRect().top+window.scrollY,height:e.offsetHeight}))")
  page.close()
  shot=Image.open(out/f'index-{view}.png').convert('RGB')
  sw,sh=round(w*scale),round(h*scale)
  gutter=25;top=90;labelh=45;rows=2 if cols==3 else 3
  W=gutter+cols*(sw+gutter);H=top+rows*(sh+labelh+gutter)+35
  board=Image.new('RGB',(W,H),'#F5F2EB');dr=ImageDraw.Draw(board)
  dr.text((gutter,25),f'WARUNG SUMATRA   /   {view.upper()}   /   CHAPTERS',fill='#21372A',font=ImageFont.truetype(fontpath2,20))
  for i,a in enumerate(areas):
   y=round(a['top']);tile=shot.crop((0,y,min(w,shot.width),min(y+h,shot.height)))
   if tile.height<h:tile=ImageOps.pad(tile,(w,h),color='#10291F',centering=(0,.4))
   tile=tile.resize((sw,sh),Image.Resampling.LANCZOS)
   col=i%cols;row=i//cols; x=gutter+col*(sw+gutter); yy=top+row*(sh+labelh+gutter)
   board.paste(tile,(x,yy))
   dr.text((x+2,yy+sh+9),f'{i+1:02d}  /  {names[i]}',fill='#263E2F',font=ImageFont.truetype(fontpath2,17 if view=='mobile' else 16))
  board.save(out/f'storyboard-{view}.png',optimize=True)
  print('storyboard',view,areas,board.size)
 b.close()
# print overview 2x2
pages=[Image.open(out/'print-pages'/f'page-{i}.png').convert('RGB') for i in range(1,5)]
w=360;h=round(pages[0].height*w/pages[0].width);margin=26
board=Image.new('RGB',(w*2+margin*3,h*2+margin*3+65),'#EDEFE8');d=ImageDraw.Draw(board)
d.text((margin,18),'MENU DO DRUKU  /  4 STRONY A4',fill='#1D3B2A',font=ImageFont.truetype(fontpath2,20))
for i,im in enumerate(pages):board.paste(im.resize((w,h),Image.Resampling.LANCZOS),(margin+(i%2)*(w+margin),margin+65+(i//2)*(h+margin)))
board.save(out/'menu-print-overview.png',optimize=True)
