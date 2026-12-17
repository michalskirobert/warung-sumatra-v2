from playwright.sync_api import sync_playwright
from pathlib import Path
import re,base64,mimetypes
p=Path('/mnt/data/warung-sumatra-v3'); root=p/'prototype';out=p/'previews';out.mkdir(exist_ok=True)
def data_url(path):
 path=(root/path).resolve()
 if not path.is_file():return None
 t=mimetypes.guess_type(str(path))[0] or 'application/octet-stream'
 return 'data:'+t+';base64,'+base64.b64encode(path.read_bytes()).decode('ascii')
css=(root/'styles.css').read_text()
def subcss(m):
 path=m.group(1);data=data_url(path)
 return 'url("'+data+'")' if data else m.group(0)
css=re.sub(r"url\(['\"]?([^'\")]+)['\"]?\)",subcss,css)
js=(root/'interaction.js').read_text()
def inline(name):
 h=(root/(name+'.html')).read_text()
 h=re.sub(r'<link[^>]*href="styles\.css"[^>]*/?>',lambda _: '<style>'+css+'</style>',h)
 h=re.sub(r'<script[^>]*src="interaction\.js"[^>]*></script>',lambda _: '<script>'+js+'</script>',h)
 h=h.replace('<script src="data.js"></script>','')
 def sub(m):
  url=m.group(1);data=data_url(url)
  return 'src="'+data+'"' if data else m.group(0)
 return re.sub(r'src="([^"]+)"',sub,h).replace('</head>','<style>.chapter-ritual{min-height:100svh!important}</style></head>')
with sync_playwright() as playwright:
 browser=playwright.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for name,w,h in [('mobile',390,844),('tablet',820,1180),('desktop',1440,900)]:
  page=browser.new_page(viewport={'width':w,'height':h},device_scale_factor=1,reduced_motion='reduce',is_mobile=(name=='mobile'),has_touch=(name=='mobile'))
  for view in ['index','menu']:
   page.set_content(inline(view),wait_until='load',timeout=30000)
   page.wait_for_timeout(350)
   page.screenshot(path=str(out/f'{view}-{name}.png'),full_page=True,animations='disabled')
   print(view,name,'doc height',page.evaluate('document.documentElement.scrollHeight'), 'overflow?',page.evaluate('document.documentElement.scrollWidth>window.innerWidth'))
  page.close()
 browser.close()
