import os,sys
d=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,os.path.join(d,'..','gedeeld'))
from bouw import bouw
# Eigen bestanden van deze site, in volgorde: eerst de basis, dan de domeinen A t/m J, dan de examens en de app zelf.
domeinen=['data-%s.js'%x for x in 'ABCDEFGHIJ']
eigen=['site.js','data-basis.js']+domeinen+['data-examen.js','data-exbronnen.js','data-toponderwerpen.js','data-casussen.js','data-casussen2.js','data-hoofdstukken.js','data-bibliotheek.js','core.js','ui.js','examen.js','docent.js','extra.js','lagen.js','isbga.js','data-verbeterd.js']
# Gedeelde modules (map gedeeld/, in alle oefensites gelijk)
modules=['account.js','casustrainer.js','signalen.js','samenvatting.js','kwaliteit.js','mclengte.js','update.js']
bouw(d, eigen, modules, dest=sys.argv[1] if len(sys.argv)>1 else None)
