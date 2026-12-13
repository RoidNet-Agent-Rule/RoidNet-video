import wave,math,random,struct
SR=44100;DUR=26.6;n=int(SR*DUR)
buf=[0.0]*n
def add(t0,sig,gain=1.0):
    i0=int(t0*SR)
    for k,s in enumerate(sig):
        i=i0+k
        if 0<=i<n: buf[i]+=s*gain
def thud(d=0.32):
    out=[]
    for k in range(int(SR*d)):
        t=k/SR;f=38+132*math.exp(-14*t);env=math.exp(-9*t)
        out.append(0.9*math.sin(2*math.pi*f*t)*env)
    return out
def kick(d=0.17):
    out=[]
    for k in range(int(SR*d)):
        t=k/SR;f=48+82*math.exp(-18*t);env=math.exp(-13*t)
        out.append(0.42*math.sin(2*math.pi*f*t)*env)
    return out
def pop(d=0.10):
    out=[]
    for k in range(int(SR*d)):
        t=k/SR;f=620+6000*t;env=math.exp(-26*t)
        out.append(0.20*math.sin(2*math.pi*f*t)*env)
    return out
def tick(d=0.045):
    out=[]
    for k in range(int(SR*d)):
        t=k/SR;env=math.exp(-70*t)
        out.append(0.05*math.sin(2*math.pi*1900*t)*env)
    return out
def whoosh(d=0.34):
    out=[];prev=0.0
    for k in range(int(SR*d)):
        t=k/SR;env=min(1,t/0.06)*math.exp(-6*t)
        x=random.uniform(-1,1);prev=prev*0.55+x*0.45
        out.append(0.30*prev*env)
    return out
TH,KI,PO,TI,WH=thud(),kick(),pop(),tick(),whoosh()
# heartbeat bed: tick + kick every 0.25s for the whole piece, quiet
t=0.0
while t<DUR-0.4:
    add(t,TI,1.0); add(t+0.25,KI,0.55); t+=0.5
# beat starts (s)
BEATS=[0.0,1.1,2.4,3.6,4.9,6.2,7.4,8.2,9.3,10.55,11.9,13.2,14.6,16.0,17.6,19.2,20.8,22.0]
SLAM={0,6,10,15}
for i,b in enumerate(BEATS):
    if i>0: add(b-0.02,WH,1.0)
    if i in SLAM: add(b,TH,1.0)
    for w in (0.26,0.37,0.48):
        add(b+w,PO,0.85)
add(1.35,TH,1.0)      # crack
add(1.80,KI,0.9)
add(22.05,TH,0.9)     # close lands
mx=max(1e-9,max(abs(x) for x in buf))
sc=0.72/mx
with wave.open('/tmp/roidmotion/sfx.wav','wb') as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR)
    w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,x*sc))*32767)) for x in buf))
print('sfx ok', round(mx,3))
