"""Five d orbitals, one energy; six oxygens split them 2 up / 3 down; three electrons; one photon."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from manim import *
from palette import *

HERE = os.path.dirname(os.path.abspath(__file__))
config.background_color = GROUND
U = 135
def P(x, y): return np.array([(x - 960) / U, (540 - y) / U, 0])
def T(s, c, size=17): return Text(s, font="Fira Sans", font_size=size, color=c)
MID, DQ = 640, 40                       # px of the unsplit level; px per Dq
XS = dict(z2=370, x2y2=660, xy=950, xz=1240, yz=1530)
SHIFT = dict(z2=6, x2y2=6, xy=-4, xz=-4, yz=-4)

class Split(Scene):
    def construct(self):
        free, ox, line = {}, {}, {}
        for k, x in XS.items():
            for d, s in ((free, ""), (ox, "_ox")):
                m = ImageMobject(f"{HERE}/img/{k}{s}.png"); m.height = 285 / U; m.move_to(P(x, MID - 150)); d[k] = m
            line[k] = Line(P(x - 105, MID), P(x + 105, MID), color=COOL, stroke_width=5)
        same = T("five shapes, one energy", MUTED).move_to(P(950, MID + 60))
        self.add(*free.values(), *line.values(), same)

        self.next_section("Six oxygens split one level into two up and three down")
        self.play(*[FadeIn(ox[k]) for k in XS], *[FadeOut(free[k]) for k in XS], FadeOut(same), run_time=.9)
        ref = DashedLine(P(265, MID), P(1635, MID), color=RULE, stroke_width=2.5, dash_length=.08)
        self.add(ref); self.bring_to_back(ref)
        self.play(FadeIn(ref), *[Group(ox[k], line[k]).animate.shift(UP * SHIFT[k] * DQ / U) for k in XS], run_time=1.8)
        up = T("pointing at oxygens", COOL).move_to(P(985, MID - 6 * DQ)); dn = T("pointing between", COOL).move_to(P(660, MID + 4 * DQ))
        self.play(FadeIn(up), FadeIn(dn), run_time=.5); self.wait(.3)

        self.next_section("Chromium's three outer electrons take the three low orbitals")
        el = {}
        for k in ("xy", "xz", "yz"):
            y = MID + 4 * DQ
            el[k] = Dot(P(XS[k], y), radius=13 / U, color=INK)
            el[k].set_z_index(5)
        self.play(LaggedStart(*[FadeIn(el[k], shift=DOWN * .8) for k in el], lag_ratio=.25), run_time=1.3); self.wait(.3)

        self.next_section("A photon lifts one electron across the gap")
        yl, yh = MID + 4 * DQ, MID - 6 * DQ
        hi = DashedLine(P(1130, yh), P(1725, yh), color=RULE, stroke_width=2.5, dash_length=.08)
        lo = DashedLine(P(1650, yl), P(1725, yl), color=RULE, stroke_width=2.5, dash_length=.08)
        gap = DoubleArrow(P(1700, yl), P(1700, yh), buff=0, color=WARM, stroke_width=4, tip_length=.16)
        lab = T("10 Dq", WARM, 24).next_to(gap, RIGHT, buff=.16)
        t = ValueTracker(0)
        def wave():
            u = t.get_value(); cx, cy = 690 + 235 * u, 985 - 165 * u          # comes in from below, clear of the labels
            return ParametricFunction(lambda s: P(cx + s, cy + 15 * np.sin(s / 7.5) * np.exp(-(s / 55) ** 2)), t_range=[-105, 105, 1.5], color=WARM, stroke_width=4)
        w = always_redraw(wave)
        self.play(FadeIn(w), run_time=.25)
        self.play(t.animate.set_value(1), run_time=1.0, rate_func=linear)
        w.clear_updaters()
        self.play(FadeOut(w, run_time=.2), el["xy"].animate(path_arc=.5).move_to(P(XS["x2y2"], yh)), run_time=.9)
        self.play(FadeIn(hi), FadeIn(lo), GrowFromPoint(gap, P(1700, yl)), FadeIn(lab), run_time=.7); self.wait(.3)
