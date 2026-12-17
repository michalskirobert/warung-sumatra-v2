from PIL import Image, ImageDraw, ImageFont, ImageOps
from pathlib import Path
from io import BytesIO
import cairosvg
p=Path('/mnt/data/warung-sumatra-v3'); svg=p/'assets/svg/botanical'; brand=p/'assets/brand';out=p/'previews';out.mkdir(exist_ok=True)
entries=[(x.stem.replace('-',' ').title(),x) for x in sorted(svg.glob('*.svg'))]
entries += [(x.stem.replace('-',' ').title(),x) for x in sorted(brand.iterdir())]
entries += [('Tropical foliage – transparent PNG',p/'assets/illustrations/banana-rainforest-foliage.png')]
cols=4;tilew=320;tileh=245;pad=28;head=145;rows=(len(entries)+cols-1)//cols
W=cols*tilew+(cols+1)*pad;H=head+rows*tileh+(rows+1)*pad
board=Image.new('RGB',(W,H),'#FAF6EC');dr=ImageDraw.Draw(board)
ff=list(Path('/usr/share/fonts').rglob('Inter*Regular*'));ffb=list(Path('/usr/share/fonts').rglob('Inter*Bold*'))
reg=str(ff[0]) if ff else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';bold=str(ffb[0]) if ffb else '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
f0=ImageFont.truetype(bold,38);f1=ImageFont.truetype(reg,17);f2=ImageFont.truetype(bold,17)
dr.text((pad,23),'WARUNG SUMATRA   /   BOTANICAL ASSET LIBRARY',font=f0,fill='#123827')
dr.text((pad,83),'12 wektorowych ilustracji botanicznych · 5 znaków marek · 1 osobna roślinność PNG',font=f1,fill='#85513E')
for i,(name,path) in enumerate(entries):
    row,col=divmod(i,cols);x=pad+col*(tilew+pad);y=head+pad+row*(tileh+pad)
    dr.rounded_rectangle((x,y,x+tilew,y+tileh),radius=18,fill='#F0EDE2',outline='#D7DCCC',width=2)
    if path.suffix=='.svg':
        try:im=Image.open(BytesIO(cairosvg.svg2png(url=str(path),output_width=260,output_height=178))).convert('RGBA')
        except Exception as ex: print('err',path,ex);continue
    else:im=Image.open(path).convert('RGBA');im.thumbnail((285,179),Image.Resampling.LANCZOS)
    lim=ImageOps.contain(im,(280,180),Image.Resampling.LANCZOS)
    xx=x+(tilew-lim.width)//2;yy=y+14+(185-lim.height)//2
    board.paste(lim,(xx,yy),lim)
    dr.text((x+17,y+204),name[:31],font=f2,fill='#203E2E')
    dr.text((x+17,y+225),path.suffix.upper().lstrip('.'),font=ImageFont.truetype(reg,11),fill='#9A7754')
board.save(out/'asset-board-v3.png',optimize=True)
print('asset-board',board.size,'entries',len(entries))
