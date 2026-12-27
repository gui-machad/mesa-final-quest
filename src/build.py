# Monta o app. Uso: python3 src/build.py
# Saídas: app/ (versão instalável, funciona offline) e artifact.html (página única)
import os,json,hashlib,re
d=os.path.dirname(os.path.abspath(__file__));J=os.path.join
r=lambda p:open(J(d,p),encoding='utf8').read()
data=J(d,'..','data');app=J(d,'..','app')
def dado(n): return open(J(data,n)).read()
page=r('page.html')
for k,n in {'__HU__':'data_hu.json','__SIX__':'data_six.json','__NINE__':'data_nine.json','__EQ__':'eq.b64'}.items(): page=page.replace(k,dado(n))
scripts='<div id="ovl" hidden></div>\n<div id="gpop" role="dialog" aria-label="Significado" hidden></div>\n'+'\n'.join('<script>\n'+r(f)+'\n</script>' for f in r('ordem.txt').split())
page=page.replace('__SCRIPTS__',scripts)
open(J(d,'..','artifact.html'),'w',encoding='utf8').write(page.replace('__FONTS__',r('fonts_web.html')).replace('__PWA__',''))
html=page.replace('__FONTS__',r('pwa_head.html')).replace('__PWA__','<script>\n'+r('pwa.js')+'\n</script>')
open(J(app,'index.html'),'w',encoding='utf8').write(html)
files=[]
for root,_,fs in os.walk(app):
    for f in fs:
        p=os.path.relpath(J(root,f),app).replace(os.sep,'/')
        if p!='sw.js' and not f.startswith('.'): files.append(p)
files.sort();h=hashlib.sha256()
for f in files: h.update(open(J(app,f),'rb').read())
sw=r('sw.tpl.js').replace('__VERSAO__',h.hexdigest()[:12]).replace('__FILES__',json.dumps(files))
open(J(app,'sw.js'),'w',encoding='utf8').write(sw)
print('ok',h.hexdigest()[:12],len(files),'arquivos')
