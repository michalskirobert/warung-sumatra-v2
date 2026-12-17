from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,re,mimetypes
p=Path('/mnt/data/warung-sumatra-v3')
root=p/'prototype'
h=(root/'menu-print.html').read_text()
def inline(m):
    file=(root/m.group(1)).resolve()
    if not file.is_file():return m.group(0)
    mime=mimetypes.guess_type(str(file))[0] or 'image/svg+xml'
    return f'url("data:{mime};base64,{base64.b64encode(file.read_bytes()).decode()}")'
h=re.sub(r'url\([\'"]?([^\)\'"]+)[\'"]?\)',inline,h)
with sync_playwright() as pl:
    b=pl.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
    page=b.new_page(viewport={'width':794,'height':1123},device_scale_factor=1,reduced_motion='reduce')
    page.set_content(h,wait_until='load')
    page.pdf(path=str(p/'Warung_Sumatra_Menu_A4.pdf'),prefer_css_page_size=True,print_background=True,margin={'top':'0','right':'0','bottom':'0','left':'0'})
    b.close()
