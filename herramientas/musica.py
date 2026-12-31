"""Compone assets/musica.mp3: 32 compases de swing que se repiten sin costura. Necesita numpy y ffmpeg."""
import numpy as np, subprocess, sys, wave
SR=32000; rng=np.random.default_rng(7); BPM_=126; L=32*4*60/BPM_; PRE=.5
n=int((3*L)*SR); mus=np.zeros((n,2))
def add(b,t,x,v=1,pan=0):
    i=int(t*SR)
    if i<0 or i>=n: return
    x=x[:n-i]; b[i:i+len(x),0]+=x*v; b[i:i+len(x),1]+=x*v
f=lambda m:440*2**((m-69)/12)
def env(d,a=.005,k=6): t=np.arange(int(d*SR))/SR; return t,np.minimum(t/a,1)*np.exp(-k*t/d)*np.minimum((d-t)/.01,1)
def banda(x,lo,hi):
    F=np.fft.rfft(x); q=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(F/(1+(q/hi)**4)*(1-1/(1+(q/lo)**4)),len(x))
def conv(x,h): N=1<<int(np.ceil(np.log2(len(x)+len(h)))); return np.fft.irfft(np.fft.rfft(x,N)*np.fft.rfft(h,N),N)[:len(x)]
def sala(b,d,mix):
    out=b.copy()
    for c in (0,1):
        m=int(d*SR); h=banda(rng.standard_normal(m),200,5000)*np.exp(-6*np.arange(m)/m); h/=np.sqrt((h**2).sum()); out[:,c]+=mix*conv(b[:,c],h)
    return out
# --- instrumentos del swing
_g={}
def cuerda(m,d,br=.5):
    k=(m,d,br)
    if k in _g: return _g[k]
    N=int(SR/f(m)); L=int(d*SR); y=np.zeros(L+N+1); x=rng.uniform(-1,1,N); 
    for _ in range(int(2+4*(1-br))): x=(x+np.roll(x,1))/2
    y[:N]=x/np.abs(x).max(); i=N
    while i<L:                      # Karplus-Strong por bloques
        e=min(i+N-1,L); y[i:e]=.996*.5*(y[i-N:e-N]+y[i-N+1:e-N+1]); i=e
    y=y[:L]; t=np.arange(L)/SR; _g[k]=y*np.minimum((d-t)/.02,1); return _g[k]
def bajo(m,d): t,e=env(d,.006,3.2); w=2*np.pi*f(m)*t; return e*(np.sin(w)+.45*np.sin(2*w)*np.exp(-6*t)+.2*np.sin(3*w)*np.exp(-12*t))+.12*np.exp(-t*90)*banda(rng.standard_normal(len(t)),400,2500)
def clar(m,d):
    t=np.arange(int(d*SR))/SR; e=np.minimum(t/.035,1)*np.minimum((d-t)/.05,1); vb=.006*np.sin(2*np.pi*5.4*t)*np.minimum(t/.3,1); w=2*np.pi*np.cumsum(f(m)*(1+vb-.02*np.exp(-t*30)))/SR
    return e*(np.sin(w)+.05*np.sin(2*w)+.32*np.sin(3*w)+.12*np.sin(5*w)+.05*np.sin(7*w))*.7
def vibra(m,d=1.1): t,e=env(d,.002,4); w=2*np.pi*f(m)*t; return e*(np.sin(w)+.28*np.sin(4*w)*np.exp(-9*t))*(1+.25*np.sin(2*np.pi*5*t))
chas=lambda: sum(np.pad(banda(rng.standard_normal(3000),1300,3600)*np.exp(-np.arange(3000)/420),(o,400-o)) for o in (0,130,290))*.6
def esco(d=.11): t,e=env(d,.012,5); return e*banda(rng.standard_normal(len(t)),3500,11000)
def ride(): t,e=env(.35,.001,7); return e*(banda(rng.standard_normal(len(t)),6000,14000)*.6+.1*np.sin(2*np.pi*5230*t)+.1*np.sin(2*np.pi*7411*t))
def bombo(): t,e=env(.25,.002,6); return e*np.sin(2*np.pi*np.cumsum(55+70*np.exp(-t*40))/SR)
BPM=BPM_; B=60/BPM; sw=lambda b: (int(b)+(2/3 if b%1 else 0))*B
AC=[([57,60,64,66],[45,48,52,54]),([57,60,64,66],[45,52,48,47]),([57,62,65,71],[50,53,57,53]),([57,60,64,66],[45,48,52,46]),([57,63,66,71],[47,51,54,53]),([56,62,64,71],[52,50,47,44]),([57,60,64,66],[45,48,50,51]),([56,62,64,71],[52,47,44,40])]
A1=[[(0,69,.5),(.5,72,.5),(1,76,1),(2,75,.5),(2.5,76,1.4)],[(1,76,.5),(1.5,78,.5),(2,76,.5),(2.5,72,1.2)],[(0,77,.5),(.5,76,.5),(1,74,1),(2,69,.5),(2.5,74,1.4)],[(0,72,.5),(.5,71,.5),(1,69,2)],[(0,75,.5),(.5,78,.5),(1,81,1),(2,78,.5),(2.5,75,1.4)],[(0,76,.5),(.5,74,.5),(1,71,1),(2,68,.5),(2.5,71,1.4)],[(0,69,.5),(.5,72,.5),(1,76,1),(2,81,1.6)],[(0,80,.5),(.5,76,.5),(1,74,.5),(1.5,71,.5),(2,68,1)]]
A2=[[(0,81,1),(1,80,.5),(1.5,81,.5),(2,76,1.6)],[(0,72,.5),(.5,76,.5),(1,78,.5),(1.5,76,.5),(2,72,1)],[(0,81,1),(1,79,.5),(1.5,77,.5),(2,74,1.6)],[(0,76,.5),(.5,75,.5),(1,76,.5),(1.5,72,.5),(2,69,1.4)],[(0,71,.5),(.5,75,.5),(1,78,.5),(1.5,81,.5),(2,83,1.4)],[(0,80,.5),(.5,76,.5),(1,74,1),(2,71,1.4)],[(0,72,.5),(.5,71,.5),(1,69,1),(2,76,1)],[(0,74,.5),(.5,71,.5),(1,68,.5),(1.5,71,.5),(2,69,1.5)]]
def swing(t0,t1,nivel,off=0,fin=False):
    k=0
    while True:
        t=t0+k*4*B
        if t>=t1-.05: break
        ch,ba=AC[(k+off)%8]; lv=nivel(t+.1); ult=fin and t+4*B>t1-1.6
        if ult:
            for j,m in enumerate([57,60,64,69,71]): add(mus,t+j*.03,cuerda(m,2.0),.2); add(mus,t+j*.03,vibra(m+12,2.0),.09)
            add(mus,t,bajo(45,1.8),.5);add(mus,t,ride(),.2);add(mus,t,bombo(),.4); break
        for b in range(4):
            tb=t+b*B
            if tb>=t1-.05: break
            add(mus,tb,bajo(ba[b],B*1.1),.42)
            if b%2: add(mus,tb,chas(),.34,.15)
            if lv>=1:
                for j,m in enumerate(ch): add(mus,tb+j*.006,cuerda(m,.17 if b%2 else .12,.6),.10 if b%2 else .055,-.35)
                add(mus,tb,esco(),.07,.3); add(mus,tb+B*2/3,esco(.07),.045,.3)
            if lv>=2:
                add(mus,tb,ride(),.10,.4)
                if b%2: add(mus,tb+B*2/3,ride(),.06,.4)
                if b==0 or b==2: add(mus,tb,bombo(),.22)
        ph=((k+off)//8)%2; me=(A2 if ph else A1)[(k+off)%8]
        for o,m,d in me:
            to=t+sw(o)
            if to>=t1-.1: continue
            if lv>=2: add(mus,to,clar(m,min(d*B,t1-to)),.115,.12)
            elif lv==1: add(mus,to,vibra(m),.12,.2)
            elif o<1 : add(mus,to,cuerda(m,.3,.3),.12,-.1)
        k+=1

# Entero, a media luz, entero sin batería y vuelta: para que no canse.
def nivel(t):
    c=int(((t%L)/L)*4); return (1,2,0,2)[c]
swing(0,3*L,nivel)
x=sala(mus,.6,.14)[:,0]
x=x[int((L-PRE)*SR):int((2*L+PRE)*SR)]      # la vuelta de en medio, con medio segundo de más a cada lado
x=np.tanh(x/np.abs(x).max()*1.6)*.8
w=wave.open('/tmp/musica.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/musica.wav','-c:a','libmp3lame','-b:a','48k','assets/musica.mp3'],check=True)
print('bucle',L,'s')
