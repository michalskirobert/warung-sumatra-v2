from PIL import Image, ImageDraw, ImageFont, ImageOps
from pathlib import Path
p=Path('/mnt/data/warung-sumatra-v3/previews');W,H=1600,900
img=Image.new('RGB',(W,H),'#F4F2EB');d=ImageDraw.Draw(img)
fonts=list(Path('/usr/share/fonts').rglob('Inter*Bold*')); bold=str(fonts[0]) if fonts else '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
regular=list(Path('/usr/share/fonts').rglob('Inter*Medium*'));reg=str(regular[0]) if regular else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
f1=ImageFont.truetype(bold,52);f2=ImageFont.truetype(reg,22);f3=ImageFont.truetype(bold,19)
d.text((62,47),'WARUNG SUMATRA',fill='#11291E',font=f1)
d.text((65,120),'RESPONSIVE EXPERIENCE  /  MOBILE-FIRST  /  VISUAL CONCEPT 03',fill='#A4543A',font=f2)
assets=[('MOBILE / 390 PX','index-mobile.png',(66,196,298,643)),('TABLET / 820 PX','index-tablet.png',(440,197,440,634)),('DESKTOP / 1440 PX','index-desktop.png',(949,226,589,367))]
for label,file,(x,y,w,h) in assets:
 a=Image.open(p/file).convert('RGB')
 orig_w=a.width; orig_h=a.height
 # crop first chapter
 # tablet first 1180 tall, mobile first 844, desktop first 900
 cropheight={390:844,820:1180,1440:900}.get(orig_w,900)
 a=a.crop((0,0,orig_w,cropheight)); a=ImageOps.fit(a,(w,h),method=Image.Resampling.LANCZOS)
 border=13
 d.rounded_rectangle((x-border,y-border,x+w+border,y+h+border),radius=26,fill='#0A2119')
 img.paste(a,(x,y))
 d.text((x,y+h+25),label,fill='#193B2B',font=f3)
# desktop second picture: story section, positioned under desktop
x,y,w,h=949,636,589,178
b=Image.open(p/'index-desktop.png').convert('RGB').crop((0,900,1440,1800))
b=ImageOps.fit(b,(w,h),method=Image.Resampling.LANCZOS,centering=(.5,.45));d.rounded_rectangle((x-8,y-8,x+w+8,y+h+8),radius=16,fill='#D2D5C9');img.paste(b,(x,y))
d.text((x,y+h+19),'DESKTOP / STORY',fill='#193B2B',font=f3)
img.save(p/'responsive-overview.png',optimize=True)
print('saved',p/'responsive-overview.png')
