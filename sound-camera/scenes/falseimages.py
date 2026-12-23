from common import *
from scipy.optimize import linear_sum_assignment
F0=16000.;SRC=np.array([-.32,.30]);N=150;G=np.sin(45*DEGREES);g=np.linspace(-G,G,N);U,V=np.meshgrid(g,g[::-1])   # view +-45 degrees: this talk's choice
i,j=linear_sum_assignment(((GRID[:,None]-MICS[None])**2).sum(2));TO=MICS[j]
W=2*np.pi*F0/C/1000
def resp(P):                                             # board y runs down, so up on the map is -y
    return 20*np.log10(np.maximum(np.abs(np.exp(1j*W*((U-SRC[0])[...,None]*P[:,0]-(V-SRC[1])[...,None]*P[:,1])).sum(2))/32,1e-3))
stops=np.array([[17,17,17],[58,36,84],[150,58,96],[232,163,61],[255,244,214]],float)
def rgba(P):
    q=np.clip(1+resp(P)/20,0,1)*4;k=np.minimum(q.astype(int),3);f=(q-k)[...,None];o=stops[k]*(1-f)+stops[k+1]*f;return np.dstack([o,np.full(q.shape,255)]).astype(np.uint8)
S=5.2;LC,RC=np.array([-3.75,.3,0]),np.array([2.7,.3,0]);bp=lambda p:LC+np.array([(p[0]-50)/100*S,(50-p[1])/100*S,0]);mp=lambda u,v:RC+np.array([u/G*S/2,v/G*S/2,0])
def peaks(P):                                            # strongest false image outside the main spot
    z=resp(P);z[np.hypot(U-SRC[0],V-SRC[1])<13.5*C/F0]=-99;k=np.unravel_index(z.argmax(),z.shape);return U[k],V[k],z[k]
class FalseImages(Scene):
    def construct(self):
        k=ValueTracker(0.);P=lambda:GRID[i]*(1-k.get_value())+TO*k.get_value()
        sq=Square(S,color=RULE,stroke_width=3).move_to(LC);fr=Square(S,color=RULE,stroke_width=3).move_to(RC)
        dots=always_redraw(lambda:VGroup(*[Dot(bp(p),radius=.085,color=COOL) for p in P()]))
        im=ImageMobject(rgba(P()));im.set_resampling_algorithm(RESAMPLING_ALGORITHMS['cubic']);im.height=S;im.move_to(RC)
        def up(m):m.pixel_array=rgba(P())
        l1=T('microphones on the board').next_to(sq,DOWN,buff=.25);l2=T('what the board would display').next_to(fr,DOWN,buff=.25)
        bar=VGroup(*[Rectangle(width=.28,height=S/60+.01,stroke_width=0,fill_opacity=1,fill_color=rgb_to_color(tuple(stops[min(int(q*4),3)]/255*(1-(q*4-min(int(q*4),3)))+stops[min(int(q*4),3)+1]/255*(q*4-min(int(q*4),3))))).move_to([5.75,.3-S/2+S*(n+.5)/60,0]) for n,q in enumerate(np.linspace(0,1,60))])
        bl=VGroup(T('0 dB',28,MUTED).next_to(bar,RIGHT,buff=.15).align_to(bar,UP),T('−20',28,MUTED).next_to(bar,RIGHT,buff=.15).align_to(bar,DOWN))
        self.add(sq,fr,im,dots,l1,l2,bar,bl)
        self.next_section('One real sound, and a copy where nothing is')
        real=Circle(.42,color=GREEN,stroke_width=5).move_to(mp(*SRC));tag=lambda s,q:T(s,32,INK).move_to(mp(*q)+1.5*RIGHT).add_background_rectangle(color=GROUND,opacity=.8,buff=.08);rl=tag('real',SRC)
        u,v,z=peaks(GRID);fake=Circle(.42,color=INK,stroke_width=5).move_to(mp(u,v));fl=tag('false',(u,v));print('strongest false image: grid %.2f %.2f %.1f dB, array %.2f %.2f %.1f dB'%(u,v,z,*peaks(MICS)))
        self.play(Create(real),FadeIn(rl),run_time=.7);self.play(Create(fake),FadeIn(fl),run_time=.7);self.wait(.3)
        self.next_section('Move the microphones to the optimised places')
        self.play(FadeOut(fake,fl),run_time=.3);im.add_updater(up);self.play(k.animate.set_value(1),run_time=4,rate_func=smooth);im.clear_updaters();up(im);self.wait(.3)
