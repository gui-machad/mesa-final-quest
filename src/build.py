# Gera ../index.html a partir de template.html + dados pré-calculados.
# Para editar lições ou perguntas, altere template.html (os arquivos em partes/ são cópias de referência de cada bloco <script>).
import os
d=os.path.dirname(os.path.abspath(__file__)); r=lambda p:open(os.path.join(d,p)).read()
out=(r('template.html').replace('__HU__',r('../data/data_hu.json')).replace('__SIX__',r('../data/data_six.json'))
     .replace('__NINE__',r('../data/data_nine.json')).replace('__EQ__',r('../data/eq.b64')))
open(os.path.join(d,'../index.html'),'w').write(out); print('index.html gerado',len(out),'bytes')
