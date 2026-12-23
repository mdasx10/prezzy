from common import *
TH=30*DEGREES;Y0=-2.3;AX,BX=-5.4,-.6                      # the board, seen edge-on; A-B stands for 50 mm
D=np.array([-np.sin(TH),-np.cos(TH),0]);F=np.array([np.cos(TH),-np.sin(TH),0]);B=np.array([BX,Y0,0]);Am=np.array([AX,Y0,0]);L=(BX-AX)*np.sin(TH)
def front(s,**k):                                        # wavefront s units past microphone B, cut at the board and the frame
    p=B+s*D;t=[(x-p[0])/F[0] for x in(-6.5,.9)]+[(3.6-p[1])/F[1],(Y0-p[1])/F[1]]
    lo,hi=max(t[0],t[2]),min(t[1],t[3])
    return Line(p+lo*F,p+hi*F,**k) if hi-lo>.02 else VMobject()
class Arrival(Scene):
    def construct(self):
        s=ValueTracker(-3.6);gap=1.5
        board=Line([-6.4,Y0,0],[.8,Y0,0],color=MUTED,stroke_width=8);a,b=[Dot(p,radius=.13,color=INK) for p in(Am,B)]
        lab=VGroup(T('left microphone').next_to(a,DOWN,buff=.25),T('right microphone').next_to(b,DOWN,buff=.25))
        waves=always_redraw(lambda:VGroup(*[front(s.get_value()-gap*i,color=COOL,stroke_width=6 if i==0 else 3,stroke_opacity=1 if i==0 else .35) for i in range(6)]))
        go=Arrow([.75,3.2,0],np.array([.75,3.2,0])+1.5*D,buff=0,color=COOL,stroke_width=5,max_tip_length_to_length_ratio=.18)
        self.add(waves,board,a,b,lab,go)
        self.next_section('The wavefront reaches the right microphone first')
        self.play(s.animate.set_value(0),run_time=2.6,rate_func=linear);self.play(Flash(b,color=WARM,line_length=.25),b.animate.set_color(WARM),run_time=.6);self.wait(.3)
        self.next_section('The left microphone is still d sin(theta) away')
        foot=Am-L*D;path=always_redraw(lambda:Line(Am,Am-max(L-s.get_value(),.001)*D,color=WARM,stroke_width=8))
        right=RightAngle(Line(foot,Am),Line(foot,B),length=.24,color=MUTED,stroke_width=3)
        ang=Angle(Line(B,foot),Line(B,Am),radius=1.15,color=INK,stroke_width=3);th=MathTex(r'\theta',font_size=36).move_to(B+1.5*np.array([np.cos(PI-TH/2),np.sin(PI-TH/2),0]))
        base=Line(Am,B,color=INK,stroke_width=5);d=MathTex('d',font_size=38).next_to(base,DOWN,buff=.2)
        self.play(Create(path),FadeIn(right),run_time=1.1);self.play(Create(base),FadeIn(d),Create(ang),FadeIn(th),run_time=.9);self.wait(.3)
        self.next_section('The front crosses that extra distance')
        self.play(FadeOut(right,ang,th),run_time=.3);self.play(s.animate.set_value(L),run_time=1.8,rate_func=linear)
        self.play(Flash(a,color=WARM,line_length=.25),a.animate.set_color(WARM),run_time=.6);self.wait(.3)
