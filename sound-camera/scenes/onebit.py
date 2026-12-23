from common import *
N=140;ph=np.linspace(0,1,N);w=lambda q:.62*np.sin(2*np.pi*q*1.5)*(.75+.25*np.cos(2*np.pi*q))
def bits(x):                                             # first-order sigma-delta, the simplest version of what the microphone does
    e=0.;o=[]
    for v in x:e+=v-(o[-1] if o else 0);o.append(1. if e>=0 else -1.)
    return np.array(o)
Q=bits(w(ph));XL,XR=-6.2,6.2;tx=np.interp(ph,[0,1],[XL,XR]);STEP=(XR-XL)/(N-1)
class OneBit(Scene):
    def construct(self):
        self.camera.background_color=GROUND
        fine=np.linspace(0,1,400);wave=line(np.interp(fine,[0,1],[XL,XR]),1.7+1.6*w(fine),COOL,6);wl=T('air pressure',32,COOL).move_to([-5.3,3.3,0])
        self.add(wave,wl)
        self.next_section('The microphone answers only yes or no, millions of times a second')
        bar=VGroup(*[Rectangle(width=STEP*.8,height=.9,stroke_width=0,fill_opacity=1 if b>0 else .1,fill_color=INK).move_to([x,-1.1,0]) for x,b in zip(tx,Q)])
        bl=T('one-bit stream',32).move_to([-5.15,-.3,0])
        self.play(FadeIn(bl),LaggedStart(*[FadeIn(r,run_time=.3) for r in bar],lag_ratio=.02),run_time=2.6);self.wait(.3)
        self.next_section('A running average brings the sound back')
        k=np.hanning(17);k/=k.sum();avg=np.convolve(Q,k,'same');s=slice(8,N-8);rec=line(tx[s],-2.6+1.3*avg[s],WARM,6);rl=T('average of neighbours',32,WARM).move_to([.1,-2.15,0])
        self.play(Create(rec),FadeIn(rl),run_time=2,rate_func=linear);self.wait(.3)
        self.next_section('Two microphones share one wire, one on each clock edge')
        self.play(FadeOut(wave,wl,bar,bl,rec,rl),run_time=.5)
        n=8;x0,dx=-3.9,1.25;rows=dict(clock=2.7,a=1.1,b=-.2,wire=-2.2);A1=[1,0,1,1,0,1,1,0];B1=[0,1,1,0,1,0,1,1]
        def step(y,h,vals,w_,x,c):                       # square trace holding each value for w_
            pts=[]
            for m,v in enumerate(vals):pts+=[[x+m*w_,y+h*v,0],[x+(m+1)*w_,y+h*v,0]]
            q=VMobject(stroke_color=c,stroke_width=5);q.set_points_as_corners(pts);return q
        ck=step(rows['clock'],.6,[0,1]*n+[0],dx/2,x0,MUTED)
        edge=VGroup(*[Line([x0+(m+1)*dx/2,2.7,0],[x0+(m+1)*dx/2,3.3,0],color=GREEN if m%2 else COOL,stroke_width=10) for m in range(2*n)])   # each bit is read at the edge that ends it
        names=VGroup(*[T(s,30,c).move_to([-5.45,rows[k]+.3,0]) for k,s,c in(('clock','clock',MUTED),('a','mic 1',COOL),('b','mic 2',GREEN),('wire','one wire',INK))])
        def cells(vals,y,off,c):
            return VGroup(*[VGroup(Rectangle(width=dx/2-.06,height=.62,stroke_width=0,fill_color=c,fill_opacity=.9 if v else .22),Text(str(v),font='Fira Sans',font_size=22,color=GROUND if v else INK)).move_to([x0+dx*(m+off),y+.3,0]) for m,v in enumerate(vals)])
        ca,cb=cells(A1,rows['a'],.25,COOL),cells(B1,rows['b'],.75,GREEN)
        self.play(Create(ck),FadeIn(names[:3]),run_time=1);self.play(LaggedStart(*[FadeIn(q) for p in zip(ca,cb) for q in p],lag_ratio=.15),run_time=1.6)
        ta,tb=[g.copy().shift(DOWN*(rows[k]-rows['wire'])) for g,k in((ca,'a'),(cb,'b'))]
        self.play(FadeIn(edge),run_time=.5);self.play(FadeIn(names[3]),TransformFromCopy(ca,ta),TransformFromCopy(cb,tb),run_time=1.6);self.wait(.3)
