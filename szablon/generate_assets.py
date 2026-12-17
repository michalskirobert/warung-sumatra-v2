from pathlib import Path
from math import sin,cos,pi
import base64,random
root=Path('/mnt/data/warung-sumatra-v3/assets')
out=root/'svg'/'botanical'
out.mkdir(parents=True,exist_ok=True)
brand=root/'brand';brand.mkdir(exist_ok=True)
def write(name, body, w=700,h=900):
    svg=f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><defs>
<linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#82973E"/><stop offset=".25" stop-color="#2D6941"/><stop offset=".7" stop-color="#11452F"/><stop offset="1" stop-color="#0B3025"/></linearGradient>
<linearGradient id="leaf2" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ADC071"/><stop offset=".4" stop-color="#447E4A"/><stop offset="1" stop-color="#173D2E"/></linearGradient>
<linearGradient id="stalk" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#8CB06F"/><stop offset=".35" stop-color="#F0D795"/><stop offset=".6" stop-color="#739449"/><stop offset="1" stop-color="#395C31"/></linearGradient>
<linearGradient id="ginger" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#E5BD73"/><stop offset=".47" stop-color="#B47B40"/><stop offset="1" stop-color="#75402D"/></linearGradient>
<linearGradient id="chili" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#F16C38"/><stop offset=".5" stop-color="#BE3226"/><stop offset="1" stop-color="#691C22"/></linearGradient>
<linearGradient id="petal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#E67752"/><stop offset=".48" stop-color="#B72D36"/><stop offset="1" stop-color="#691D2C"/></linearGradient>
<radialGradient id="gold"><stop stop-color="#EFCE7A"/><stop offset=".7" stop-color="#BA894C"/><stop offset="1" stop-color="#875C30"/></radialGradient>
</defs>{body}</svg>'''
    (out/name).write_text(svg)

# banana leaves illustrated using Bézier paths and ribbing
leaves=[]
for n,(tx,ty,sx,sy,rot,op) in enumerate([(55,420,1,1,-23,1),(280,330,.77,.86,26,.96),(85,705,.83,.75,-50,.9)]):
    ribs=''
    for i in range(1,12):
        y=35+i*24
        ribs+=f'<path d="M 23 {y} Q {55+i*1.6} {y-14} {75+i*7} {y-34}" stroke="#CCDD8D" stroke-opacity=".36" fill="none" stroke-width="1.4"/>'
        ribs+=f'<path d="M 23 {y} Q {-8+i*.4} {y-10} {-45-i*4.7} {y-26}" stroke="#89AA64" stroke-opacity=".30" fill="none" stroke-width="1.4"/>'
    leaves.append(f'<g transform="translate({tx} {ty}) rotate({rot}) scale({sx} {sy})" opacity="{op}"><path d="M22 405 C-18 275 -94 207 -115 113 C-130 44 -72 -10 0 -63 C111 13 166 115 141 182 C105 284 38 329 22 405Z" fill="url(#leaf{2 if n==1 else ""})"/><path d="M22 405Q30 177 0 -60" stroke="#D5D18C" stroke-width="5" fill="none"/><path d="M22 405Q30 177 0 -60" stroke="#153D29" stroke-opacity=".4" stroke-width="1" fill="none"/>{ribs}</g>')
write('banana-leaves.svg',''.join(leaves),700,900)

# palm frond: curved branch and individually contoured lanceolate leaflets
palm=['<path d="M70 870 Q 230 440 612 104" fill="none" stroke="#6F7042" stroke-width="9" stroke-linecap="round"/>']
for i in range(28):
    t=(i+1)/29
    x=70+542*t-55*sin(pi*t); y=870-766*t+85*sin(pi*t)
    ln=140*(.55+.58*sin(pi*t))
    dy= -50*(1-t)
    for side in (-1,1):
        xo=x+side*(ln*.95); yo=y- ln*.28+dy
        width=16*(.45+.8*sin(pi*t))
        palm.append(f'<path d="M{x:.1f} {y:.1f} Q{x+side*ln*.38:.1f} {y-ln*.63:.1f} {xo:.1f} {yo:.1f} Q{x+side*ln*.45:.1f} {y-ln*.19+width:.1f} {x:.1f} {y:.1f}" fill="url(#leaf)" stroke="#4B7442" stroke-width=".65"/>')
write('palm-frond.svg',''.join(palm),700,900)

# lemongrass bunch with realistic stalk taper and slender leaf tips
lem=[]
for i in range(7):
    x=80+i*46; shift=i*13; angle=-15+i*4
    lem.append(f'<g transform="rotate({angle} {x} 530)"><path d="M{x} 635 Q{x+shift*.1} 449 {x+16} 320 C{x+28} 205 {x+52} 130 {x+63} 24 C{x+45} 149 {x+34} 237 {x+35} 330 L{x+28} 628Z" fill="url(#stalk)" stroke="#70915B" stroke-width="1"/><path d="M{x+10} 630 Q{x+20} 400 {x+24} 275" fill="none" stroke="#F7E3B5" stroke-width="2.4" opacity=".8"/><path d="M{x+15} 360 Q{x+85} 210 {x+120} 45 Q{x+93} 206 {x+41} 411" fill="url(#leaf2)" opacity=".85"/></g>')
    for j in range(3):
        lem.append(f'<path d="M{x+9} 637q{j*9-9} 23 {j*19-30} 56" stroke="#B59E66" stroke-width="2.3" fill="none"/>')
write('lemongrass-bundle.svg',''.join(lem),560,740)

# star anise formed from individual woody seed husks
star=[]
for k in range(8):
    a=k*45;star.append(f'<g transform="rotate({a} 350 350)"><path d="M350 343 Q327 274 332 177 Q364 200 385 241L360 342Z" fill="url(#ginger)" stroke="#573928" stroke-width="4"/><path d="M350 330L350 214" stroke="#E6BC70" stroke-width="3" fill="none"/><ellipse cx="353" cy="270" rx="9" ry="16" fill="#592C22" transform="rotate(8 353 270)"/></g>')
star.append('<circle cx="350" cy="350" r="34" fill="url(#ginger)" stroke="#6D3C25" stroke-width="5"/>')
write('star-anise.svg',''.join(star),700,700)

# turmeric / galangal botanical spice bundle
roots=['<ellipse cx="332" cy="635" rx="210" ry="29" fill="#321F12" opacity=".12"/>']
for i,(x,y,ang,sc) in enumerate([(180,480,-30,1),(260,475,10,.82),(365,455,35,.95),(430,540,80,.70)]):
    roots.append(f'<g transform="translate({x} {y}) rotate({ang}) scale({sc})"><path d="M-45 -124Q-91 -66 -86 4Q-83 75 -33 109Q38 122 76 80Q108 36 67 -36Q70 -91 28 -123Z" fill="url(#ginger)" stroke="#9B5F35" stroke-width="4"/><path d="M-74 -40Q-30 -45 66 -53M-80 -10Q-27 -15 77 -16M-77 35Q-30 37 83 26M-53 65Q-2 69 65 60" stroke="#7D542D" fill="none" stroke-width="5" opacity=".38"/><circle cx="20" cy="-33" r="8" fill="#EDC67D" opacity=".7"/></g>')
for i,(x,y,r) in enumerate([(470,410,52),(510,545,70),(250,655,62)]):
    roots.append(f'<g><circle cx="{x}" cy="{y}" r="{r}" fill="#DEC291" stroke="#9A6532" stroke-width="9"/><circle cx="{x}" cy="{y}" r="{r-10}" fill="#EBAE25" stroke="#FFE18D" stroke-width="4"/><circle cx="{x}" cy="{y}" r="{r-25}" fill="#CC771A" opacity=".25"/></g>')
write('turmeric-galangal.svg',''.join(roots),700,760)

# chili pair glossy multi-curved
ch=[]
for x,y,ang,s in [(220,260,-25,1),(330,340,38,.85),(125,390,-50,.78)]:
    ch.append(f'<g transform="translate({x} {y}) rotate({ang}) scale({s})"><path d="M0 0 Q-35 67 15 153 Q52 211 132 260 Q98 182 89 106 Q78 35 0 0Z" fill="url(#chili)" stroke="#852A23" stroke-width="4"/><path d="M16 34Q24 91 45 146" stroke="#FFBA74" stroke-width="10" opacity=".5" fill="none" stroke-linecap="round"/><path d="M0 0 Q18 -12 41 -8L33 15L15 13L-4 25L-13 10Z" fill="#4A7A35"/><path d="M18 -10Q15 -54 45 -66" fill="none" stroke="#4B6A2F" stroke-width="11" stroke-linecap="round"/></g>')
write('red-chilies.svg',''.join(ch),560,700)

# pepper branch + berries
pep=['<path d="M108 602Q265 452 491 135" stroke="#5E6C3A" fill="none" stroke-width="12"/>']
for i in range(12):
    x=121+i*30; y=596-i*34;side=-1 if i%2 else 1
    pep.append(f'<g transform="translate({x} {y}) rotate({-40 if side==-1 else 37})"><path d="M0 0Q35 -77 94 -93Q105 -42 0 0" fill="url(#leaf2)" stroke="#78934B"/><path d="M0 0L84 -80" stroke="#D3DA9D" opacity=".45"/></g>')
    for j in range(3):
        pep.append(f'<circle cx="{x+22+j*7}" cy="{y+13+j*6}" r="{7+j%2*2}" fill="{["#322B23","#4A3224","#67472D"][j]}" stroke="#88623F" stroke-width="1.2"/>')
write('pepper-vine.svg',''.join(pep),600,720)

# Rafflesia arnoldii stylized scientific botanical illustration (not a food ingredient)
raf=['<g transform="translate(365 355)">']
for i in range(5):
    raf.append(f'<g transform="rotate({i*72})"><path d="M-53 -73 Q-185 -234 -128 -294 Q-12 -354 121 -287 Q178 -242 58 -68Z" fill="url(#petal)" stroke="#8E2C2D" stroke-width="6"/>')
    for j in range(13):
        x=((j%4)-1.5)*32;y=-125-(j//4)*39
        raf.append(f'<ellipse cx="{x}" cy="{y}" rx="{7+j%3*2}" ry="{5+j%2*2}" fill="#F2C482" opacity=".88"/>')
    raf.append('</g>')
raf+=['<circle r="115" fill="#9B4635" stroke="#F0B16A" stroke-width="15"/>','<circle r="84" fill="#512924" stroke="#D9935D" stroke-width="13"/>']
for i in range(32):
    a=i*2*pi/32;x=57*cos(a);y=57*sin(a);raf.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="6" ry="13" fill="#E1AA60" transform="rotate({i*360/32} {x:.1f} {y:.1f})"/>')
raf.append('</g>')
write('rafflesia-sumatra.svg',''.join(raf),730,720)

# Decorative branching fern shaped from fine subleaves
fern=['<path d="M100 730Q290 500 580 48" fill="none" stroke="#7B934E" stroke-width="9"/>']
for i in range(22):
    t=i/23;x=100+480*t;y=730-682*t
    for s in (-1,1):
        ex=x+s*(110*(1-t/2));ey=y-54*(1-t)+s*9
        fern.append(f'<path d="M{x:.1f} {y:.1f} Q{(x+ex)/2+s*19:.1f} {y-65:.1f} {ex:.1f} {ey:.1f} Q{(x+ex)/2:.1f} {y-11:.1f} {x:.1f} {y:.1f}" fill="{ "#2F6847" if s>0 else "#467B42" }" stroke="#7B9653" stroke-width=".6"/>')
write('fern-frond.svg',''.join(fern),750,800)

# botanical frangipani blossom
flower=[]
for i in range(5):
    flower.append(f'<g transform="rotate({i*72} 300 300)"><path d="M300 300Q203 220 248 153Q310 116 344 176Q372 235 300 300" fill="#F6F0CE" stroke="#E4D49D" stroke-width="3"/><path d="M300 290 Q275 241 294 194" stroke="#E3B35C" stroke-width="8" fill="none" opacity=".75"/></g>')
flower.append('<circle cx="300" cy="300" r="30" fill="url(#gold)"/>')
write('frangipani.svg',''.join(flower),600,600)

# Vintage motif inline border / tapestry as independent scalable asset
motif=['<rect x="2" y="2" width="1596" height="114" rx="8" fill="#631F25" stroke="#D6A458" stroke-width="4"/>']
for i in range(16):
    x=55+i*98
    motif.append(f'<g transform="translate({x} 59)" fill="none" stroke="#D7AA5E" stroke-width="2.4"><path d="M0 -43L37 0L0 43L-37 0Z"/><path d="M0 -27L21 0L0 27L-21 0Z"/><path d="M0 -10Q13 -19 10 0Q19 13 0 10Q-13 19 -10 0Q-19 -13 0 -10Z"/><circle r="4" fill="#D7AA5E"/></g>')
write('minangkabau-tapestry.svg',''.join(motif),1600,118)

# hero canopy silhouette, svg retains crispness on all widths
canopy=['<path d="M0 0H1600V65 Q1460 85 1360 93 Q1220 56 1100 107 Q970 74 850 100 Q730 77 590 135 Q490 85 375 108 Q250 67 130 91L0 77Z" fill="#0B291D" opacity=".75"/>']
for i in range(26):
    cx=20+i*66;cy=65+int(23*sin(i));scale=.56+.25*sin(i*2)
    canopy.append(f'<g transform="translate({cx} {cy}) scale({scale:.2f})" fill="#123F2B" opacity=".95"><path d="M0 0Q-60 27 -50 103Q-2 65 0 0Z"/><path d="M0 0Q56 40 50 95Q12 57 0 0Z"/></g>')
write('rainforest-canopy.svg',''.join(canopy),1600,195)

# brand marks sourced from exact open-source Simple Icons paths (logos remain trademarks)
paths={
'whatsapp':('M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z','#FFFFFF','#25D366'),
'instagram':('M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077','#FFFFFF','instagram'),
'facebook':('M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z','#FFFFFF','#0866FF')
}
for name,(path,color,bg) in paths.items():
    grad='<defs><linearGradient id="ig" x1="0" y1="24" x2="24" y2="0"><stop stop-color="#FCAF45"/><stop offset=".35" stop-color="#E1306C"/><stop offset=".7" stop-color="#833AB4"/><stop offset="1" stop-color="#405DE6"/></linearGradient></defs>' if bg=='instagram' else ''
    fill='url(#ig)' if bg=='instagram' else bg
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">{grad}<rect x="0" y="0" width="48" height="48" rx="13" fill="{fill}"/><g transform="translate(8 8) scale(1.3333333)"><path d="{path}" fill="{color}"/></g></svg>'
    (brand/(name+'.svg')).write_text(svg)

uber='M0 2.8645v4.9972c0 1.8834 1.3315 3.1297 3.0835 3.1297a2.9652 2.9652 0 0 0 2.1502-.876v.7425H6.445V2.8645H5.223v4.9339c0 1.2642-.8696 2.1198-1.9954 2.122-1.1386-.0023-1.997-.834-1.997-2.122V2.8645zm7.3625 0v7.9934h1.163v-.7318a2.9915 2.9915 0 0 0 2.1177.876c1.714.048 3.1295-1.3283 3.1295-3.0429s-1.4155-3.091-3.1295-3.0429a2.9674 2.9674 0 0 0-2.107.876V2.8645zm9.8857 2.0561c-1.6752-.0074-3.0369 1.3492-3.0356 3.0245 0 1.7366 1.3732 3.0373 3.1537 3.0373a3.123 3.123 0 0 0 2.5578-1.2438l-.8495-.6177a2.0498 2.0498 0 0 1-1.7083.8585c-.9763.0126-1.8147-.6915-1.971-1.6553h4.818v-.379c0-1.734-1.254-3.0238-2.9638-3.0245zm6.1632.0667a1.5943 1.5943 0 0 0-1.376.7657v-.7186h-1.163v5.8235h1.1741V7.5465c0-.9023.5581-1.4847 1.3268-1.4847h.4949V4.9886c-.1576.0013-.3186-.0009-.4568-.0013zm-6.2034.944a1.844 1.844 0 0 1 1.8337 1.486H15.424a1.844 1.844 0 0 1 1.784-1.486zm-6.6589.0056c1.1223-.0084 2.0365.8992 2.0364 2.0215-.0026 1.1203-.914 2.0258-2.0343 2.021a2.0151 2.0151 0 0 1-1.4159-.5987A2.0152 2.0152 0 0 1 8.55 7.9592a2.0152 2.0152 0 0 1 .5838-1.422 2.0152 2.0152 0 0 1 1.4153-.6003zM0 12.9864v7.9716h5.7222v-1.3666H1.5458v-1.971h4.0647v-1.314H1.5458v-1.9556h4.1764v-1.3644zm14.5608.4097v1.6861h-1.1519v1.338h1.1545v3.143c0 .7927.5712 1.4209 1.6005 1.4209h1.6425L17.8 19.646h-1.1412c-.3482 0-.5714-.1509-.5714-.464v-2.7683H17.8v-1.3316h-1.7062v-1.686zm-5.2974 1.5275c-1.7348-.0103-3.141 1.4035-3.1214 3.1382.0196 1.7346 1.4575 3.1163 3.1915 3.0668a2.9915 2.9915 0 0 0 1.912-.6655v.532h1.5175v-5.9129h-1.509v.5257a3.0047 3.0047 0 0 0-1.9205-.6835c-.0244-.0007-.0492-.0006-.0701-.0008zm11.771.0077c-1.5855 0-2.7002.6437-2.7002 1.8854 0 .8607.6132 1.4213 1.936 1.695l1.4478.3286c.5694.1095.7224.2585.7224.4906 0 .3701-.438.6022-1.1279.6022-.876 0-1.3774-.1907-1.5723-.8477h-1.533c.219 1.2307 1.1563 2.05 3.0484 2.05h.0022c1.752 0 2.7422-.819 2.7422-1.9534 0-.8059-.5847-1.4084-1.8089-1.6668l-1.2943-.2605c-.7511-.1358-.988-.2738-.988-.5454 0-.357.3616-.5757 1.0295-.5757.7227 0 1.2527.1925 1.406.8473h1.5175c-.0854-1.2286-.9899-2.0497-2.8273-2.0497zM9.467 16.1815c1.0092.0096 1.8188.8369 1.8067 1.8461.0014 1.0046-.8198 1.816-1.8243 1.8025-1.0075-.0048-1.8203-.8256-1.8155-1.833.0048-1.0076.8255-1.8204 1.833-1.8156z'
(brand/'ubereats.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#FFFFFF"/><g transform="translate(5 4) scale(1.59)"><path d="{uber}" fill="#111111"/></g><path d="M10 32h28v2H10z" fill="#06C167" opacity=".65"/></svg>')

# source Pyszne.pl PNG - exact byte-for-byte content from public/icons/pyszne_pl.png in user's GitHub repository
pyszne='''iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAMAAACahl6sAAAAaVBMVEX/gAD/////58//9ev//vv//Pj/pk3/2bL/t27/njv/iRL/4cP/06f/w4b/vnz/oUL/lCn/kCH/hAn/79//7Nn/5cr/1av/zZv/unT/sF//q1X/mTL/9u3/6tT/3br/yZP/s2f/ixb/ihRuiy8AAAACbElEQVR42u3ZiXKbMBRA0ffSeI/XJs3W/f8/sm5toeUBwqRmjOaemUwsIwQ3ODHjCAAAAAAAAAAAAAAAAAAAAAAAAAAAAIArUSmCHpWQoid7P1jLCKn3bzTWy6OhEYdovRcZl7kao7wkqmWEaCEhWkiIFhKihYRoxlTGQVXLuCSlhGjevYyANpvJjV0S1V3PN8LtbZW0nEh8r3v6cuLtoS9aWUjW8CE7UZ1WT8XbXyVwp4GVZAwRokGI+4pDKibEk0ZDhWhLiJlRbEjwyyKNhgnRlpC6KT4kKZVw+4Nq+grV0IObnaxqD+NnDRvyOX3GLx1xM7KXXgNRiPWYD/Hn2BIi5pSyIZ7ZKQlZh7OkWW1IurEpJDpV/8raqicdQsyDavGJezS9Woi3cROrPQ5uGO8bhfxOz9980Bk/HCBETIgf2iPNT99X1TM/w1N+j1+k4gwRIibE7ac1B3ozP/+vooHGkLeuIRsRWZ7HzxeEhDP9t4o5jgn51C1EO4ZU3CgbMpttxElDRL1opRsMkYQPCfZMhjKWkHj6zvx9bQt5l5ANuRsq5EnP5uniyTI2ZGGP0v+vljPtGWLu/xfp/Yo0hcQ3BvuPhazC4cdDXlreymtCJtVnHG5T3zdEv0efEDtZA5INSWbcS837vXQN0XhwMv8PIZNsSH155u7Xum+4C/3mt0liVh8yDSY/+lVzIRP5a69n8Ssp7MiELBoO+VoNv0s3v4K+Xn48SejS1ZIQOzwM9y/664Zcss7zyEOWSzd33CF6VFaIFBIiQ4dYh/VE+lvq0VYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAjMAfe3UOgn/jBKgAAAAASUVORK5CYII='''
(brand/'pyszne-pl-original.png').write_bytes(base64.b64decode(pyszne))
print('Vector botanical assets:',len(list(out.glob('*.svg'))),'Brand assets:', len(list(brand.iterdir())))
