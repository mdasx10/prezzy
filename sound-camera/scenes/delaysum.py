from common import *
X=np.sort(MICS[:,0]);X=X[np.linspace(0,31,6).round().astype(int)]/1000;SRC=30*DEGREES;F0=5000.;SG=.13e-3   # six real microphones, left to right
burst=lambda t:np.exp(-t*t/2/SG**2)*np.cos(2*np.pi*F0*t);t=np.linspace(-.62e-3,.62e-3,420)
late=lambda a:-(X-X.mean())*np.sin(a)/C                  # arrival time relative to the middle, sound from angle a (right is positive)
tr=lambda look:np.array([burst(t-q) for q in late(SRC)-late(look)])
loud=lambda look:np.sqrt((tr(look).sum(0)**2).mean());TOP=loud(SRC)
XL,XR=-5.9,1.1;tx=np.interp(t,[t[0],t[-1]],[XL,XR]);YS=np.linspace(3.2,-.45,6);px=lambda a:np.interp(a,[-PI/2,PI/2],[2.5,6.5]);py=lambda v:-2.9+3.6*v
class DelaySum(Scene):
    def construct(self):
        look=ValueTracker(0.);seen=[0.,0.]
        base=VGroup(*[Line([XL,y,0],[XR,y,0],color=RULE,stroke_width=2) for y in YS]);dots=VGroup(*[Dot([-6.35,y,0],radius=.11,color=INK) for y in YS])
        def traces():
            q=tr(look.get_value());return VGroup(*[line(tx,YS[i]+.33*q[i],COOL,4) for i in range(6)])
        def total():return line(tx,-2.4+.2*tr(look.get_value()).sum(0),WARM,6)
        dots.add(T('left microphone',28,MUTED).move_to([-5.5,3.72,0]),T('right microphone',28,MUTED).move_to([-5.4,-.97,0]))
        self.add(base,dots)
        self.next_section('Six microphones hear one click at six different moments')
        T0=traces();self.play(LaggedStart(*[Create(m) for m in T0],lag_ratio=.12),run_time=1.8);self.wait(.3)
        self.next_section('Add them as they are: they partly cancel')
        sb=Line([XL,-2.4,0],[XR,-2.4,0],color=RULE,stroke_width=2);sl=T('sum',32,WARM).move_to([-6.42,-2.4,0]);S0=total()
        self.play(FadeIn(sb,sl),*[TransformFromCopy(m,S0) for m in T0],run_time=1.4)
        self.remove(T0,S0,*self.mobjects);live=always_redraw(traces);tot=always_redraw(total);self.add(base,dots,sb,sl,live,tot);self.wait(.3)   # one sum line, not six copies
        self.next_section('Undo the delays for one direction after another')
        ax=Line([2.4,-2.9,0],[6.6,-2.9,0],color=MUTED,stroke_width=3);marks=VGroup(*[T(n,28,MUTED).move_to([px(a),-3.25,0]) for a,n in((-PI/2,'left'),(0,'ahead'),(PI/2,'right'))])
        yl=T('loudness of the sum',30,WARM).move_to([4.5,1.75,0]);al=T('direction tested',28,MUTED).move_to([4.5,-3.7,0])
        def curve():
            v=look.get_value();seen[0]=min(seen[0],v);seen[1]=max(seen[1],v);a=np.linspace(seen[0],seen[1]+1e-4,140);return line(px(a),py(np.array([loud(q) for q in a])/TOP),WARM,5)
        cur=always_redraw(curve);dot=always_redraw(lambda:Dot([px(look.get_value()),py(loud(look.get_value())/TOP),0],radius=.12,color=INK))
        self.play(FadeIn(ax,marks,al,yl,dot),run_time=.6);self.add(cur,dot)
        self.play(look.animate.set_value(SRC),run_time=3,rate_func=smooth);self.wait(.3)
        self.next_section('Every other direction adds up to less')
        self.play(look.animate.set_value(PI/2),run_time=1.6,rate_func=smooth);self.play(look.animate.set_value(-PI/2),run_time=3.4,rate_func=smooth);self.wait(.2)
        pk=DashedLine([px(SRC),-2.9,0],[px(SRC),py(1),0],color=INK,stroke_width=3);pl=T('30° right',30).next_to([px(SRC),py(1),0],UP,buff=.15)
        self.play(Create(pk),FadeIn(pl),run_time=.7);self.wait(.3)
