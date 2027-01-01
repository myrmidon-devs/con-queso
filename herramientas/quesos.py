#!/usr/bin/env python3
"""Genera src/quesos.js: los diez quesos, planos, sin contorno y con la misma luz (desde la izquierda)."""
import math,json,pathlib
_n=[0]
def S(d,f,x=''): return f'<path d="{d}" fill="{f}"{" "+x if x else ""}/>'
def E(x,y,a,b,f,t=''): return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}"{" "+t if t else ""}/>'
def L(d,c,w): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def F(d,f,dentro=''):
    if not dentro: return S(d,f)
    _n[0]+=1;i=f'q{_n[0]}'
    return f'<clipPath id="{i}"><path d="{d}"/></clipPath>'+S(d,f)+f'<g clip-path="url(#{i})">{dentro}</g>'
def rueda(h,rx,ry,cy,lado,sombra,tapa,luz,pasta,pasta2,borde,canto='',a1=48,a2=122,ojos=('','')):
    p=lambda a:(rx*math.cos(math.radians(a)),cy+ry*math.sin(math.radians(a)))
    (x1,y1),(x2,y2)=p(a1),p(a2);b=7
    izq=f'M{-rx} {cy}V{cy+h}A{rx} {ry} 0 0 0 {x2:.1f} {y2+h:.1f}V{y2:.1f}A{rx} {ry} 0 0 1 {-rx} {cy}Z'
    der=f'M{rx} {cy}V{cy+h}A{rx} {ry} 0 0 1 {x1:.1f} {y1+h:.1f}V{y1:.1f}A{rx} {ry} 0 0 0 {rx} {cy}Z'
    ta=f'M0 {cy}L{x1:.1f} {y1:.1f}A{rx} {ry} 0 1 0 {x2:.1f} {y2:.1f}Z'
    ci=f'M0 {cy}L{x2:.1f} {y2:.1f}V{y2+h:.1f}L0 {cy+h}Z';cd=f'M0 {cy}L{x1:.1f} {y1:.1f}V{y1+h:.1f}L0 {cy+h}Z'
    return F(ci,pasta2,S(f'M{x2:.1f} {y2-5:.1f}h{b}v{h+9}h-{b}Z',borde)+ojos[0])+F(cd,pasta,S(f'M{x1:.1f} {y1-5:.1f}h-{b}v{h+9}h{b}Z',borde)+ojos[1])+F(izq,lado,canto)+F(der,lado,canto+S(f'M{x1:.0f} -100H200V200H{x1:.0f}Z',sombra,'opacity=".55"'))+F(ta,tapa,E(-14,cy-5,rx-20,ry-9,luz))
def ojos(f,c): return ''.join(E(f*x,y,a,a*.75,c) for x,y,a in((24,6,4),(46,34,5),(22,44,3.5),(62,12,3)))
def manchego():
    z=''.join(L('M-154 %d'%y+'l11 11l11 -11'*14,'#8b5a30',4) for y in(-20,-2,16,34,52,70,88))
    return rueda(74,138,46,-36,'#5f3a1c','#3f2511','#e9cf8d','#f0dba3','#fbeec4','#ecd59a','#5f3a1c',z,ojos=(ojos(-1,'#d2b46e'),ojos(1,'#e3c98a')))
def cabrales():
    fr='M-140 -8L58 30L58 98L-132 58Z';la='M58 30L142 -44L140 22L58 98Z';to='M-140 -8Q-20 -78 142 -44L58 30Z'
    v=lambda x,y,s,r=0:f'<path transform="translate({x} {y}) rotate({r}) scale({s})" d="M-30 3C-20 -7 -10 -1 0 -8C10 -13 16 -4 28 -8C24 3 12 1 6 8C-4 13 -14 3 -30 3Z" fill="#5b7f8c"/>'
    return F(to,'#fbf7ea',v(-46,-24,.8,-8)+v(30,-44,.9,4)+v(74,-24,.8,-16)+v(6,-8,.7,10))+F(fr,'#ece4cd',v(-94,22,.9,12)+v(-40,46,1,-4)+v(12,40,.9,14)+v(30,76,.8,6)+v(-52,14,.6,16)+v(-104,48,.55,10)+v(-10,68,.55,8))+F(la,'#8d7a5c',S('M58 98L140 22V-4L58 70Z','#75644a'))
def tetilla():
    d='M0 -110C13 -110 19 -100 18 -88C20 -62 44 -46 74 -26C110 0 122 30 116 58C106 98 60 106 0 106C-60 106 -106 98 -116 58C-122 30 -110 0 -74 -26C-44 -46 -20 -62 -18 -88C-19 -100 -13 -110 0 -110Z'
    return F(d,'#efc569',S('M10 -120C4 -40 70 -10 62 44C56 84 10 104 -40 116H160V-120Z','#e0ae4c')+S('M-60 -14C-84 6 -92 28 -90 48C-82 24 -70 6 -48 -12Z','#f9e0a0'))
def emmental():
    fr='M-144 -12L62 28V104L-138 58Z';la='M62 28L146 -52V18L62 104Z';to='M-144 -12Q-20 -92 146 -52L62 28Z'
    h=lambda x,y,a,b:E(x,y,a,b,'#d8951f')+f'<path d="M{x-a} {y}A{a} {b} 0 0 1 {x+a} {y}A{a} {b*.6:.1f} 0 0 0 {x-a} {y}Z" fill="#b87710"/>'
    return F(to,'#fbdc7c',E(-26,-32,20,7,'#e8bb4a')+E(60,-40,24,9,'#e8bb4a'))+F(fr,'#f4bd37',h(-84,24,22,17)+h(-20,50,15,13)+h(30,48,19,18)+h(-44,14,8,6)+h(-108,48,7,6))+F(la,'#cf8a25')
def edam():
    cu='M-88 -64C-146 -36 -148 62 -90 90C-40 112 40 112 90 90C148 62 146 -36 88 -64Z'
    cd='M0 -60L56 -36C100 -12 102 72 60 100L0 52Z';ci='M0 -60L-48 -34C-92 -10 -94 74 -52 103L0 52Z'
    return F(cu,'#c4312a',S('M80 -80C124 -20 118 50 60 116H160V-80Z','#9f231f')+S('M-104 -44C-128 -22 -132 14 -124 38C-120 8 -112 -20 -90 -44Z','#dc5a4f'))+E(0,-61,89,31,'#d9483f')+F(ci,'#eccb7c',L('M-48 -34C-92 -10 -94 74 -52 103','#c4312a',12)+ojos(-1,'#d2aa52'))+F(cd,'#fae6ac',L('M56 -36C100 -12 102 72 60 100','#c4312a',12)+ojos(1,'#e3c47a'))
def brie():
    return rueda(42,142,47,-18,'#dfd8c8','#c3baa5','#f7f3e8','#fffdf6','#fbe5a4','#f0d17f','#f7f3e8')
def mimolette():
    cor='M-124 92C-136 20 -112 -100 0 -104C76 -106 124 -50 126 10C128 48 124 74 116 92Z';ca='M-60 92C-74 6 -34 -82 34 -84C94 -84 126 -36 126 12C128 46 124 72 116 92Z'
    return F(cor,'#8a6b4a',''.join(E(x,y,a,a*.8,'#745738') for x,y,a in((-102,20,8),(-88,-34,7),(-64,-70,7),(-84,66,7),(-26,-94,5))))+F(ca,'#e88a35',S('M130 -40C116 40 60 80 -30 96H150Z','#d5742a')+L('M-2 -20l18 14l-4 18M62 14l-12 20l14 12','#bf6420',4))
def burrata():
    d='M-18 -56C-60 -44 -118 -14 -120 36C-122 86 -70 102 0 102C70 102 122 86 120 36C118 -14 60 -44 18 -56Z';mo='M-18 -54C-34 -82 -42 -100 -28 -108C-14 -113 -10 -98 0 -98C10 -98 14 -114 30 -108C44 -100 34 -80 18 -54Z'
    return F(mo,'#e9e2d2')+F(d,'#fbf8ef',S('M50 -60C96 0 84 66 -20 110H150V-60Z','#ebe4d5')+L('M-12 -50C-28 -32 -38 -18 -42 2M10 -50C24 -34 34 -20 40 0','#d9d0bd',4))+S('M-22 -60Q0 -48 22 -60L20 -48Q0 -36 -20 -48Z','#5f8250')+S('M22 -56C46 -92 90 -100 118 -82C110 -52 68 -36 22 -56Z','#5f8250')+L('M30 -58C58 -64 84 -72 106 -80','#86a676',3)
def murcia():
    return rueda(92,112,38,-54,'#84305a','#561b39','#9c4570','#b0608a','#fdf9ee','#ece3cf','#84305a',ojos=(ojos(-1,'#d9cdb2'),ojos(1,'#e9dfc8')))
def rulo():
    cu='M-112 -50H52V90H-112C-146 84 -146 -44 -112 -50Z'
    motas=''.join(E(x,y,a,a*.7,c) for x,y,a,c in((-96,-20,7,'#8b9296'),(-62,18,8,'#8b9296'),(-30,-26,6,'#8b9296'),(-84,58,6,'#3c4347'),(-20,56,8,'#3c4347'),(-118,24,6,'#3c4347'),(-46,-4,4,'#3c4347'),(4,8,6,'#8b9296')))
    cara=lambda x:E(x,20,40,70,'#4b5256')+E(x,20,33,62,'#eadfc4')+E(x,20,25,52,'#fdfaf1')
    return F(cu,'#697175',S('M-150 48Q-60 62 60 50V100H-150Z','#4b5256')+S('M-122 -42H50V-30H-130Z','#9aa1a4')+motas)+cara(48)+S('M104 -50H114V90H104Z','#4b5256')+E(104,20,32,70,'#697175')+cara(112).replace('rx="40"','rx="32"').replace('rx="33"','rx="26"').replace('rx="25"','rx="19"')
Q=[manchego,cabrales,tetilla,emmental,edam,brie,mimolette,burrata,murcia,rulo]
if __name__=='__main__':
    o=[q() for q in Q]
    pathlib.Path(__file__).resolve().parent.parent.joinpath('src/quesos.js').write_text('// Generado por herramientas/quesos.py\nexport const QUESOS = '+json.dumps(o,ensure_ascii=False,indent=1)+';\n')
