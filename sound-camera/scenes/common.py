"""Shared look and data for the talk's Manim scenes."""
import json,os
import manimpango,numpy as np
from manim import *
from palette import GROUND,INK,MUTED,RULE,WARM,COOL,GREEN,ROSE,VIOLET
H=os.path.dirname(os.path.abspath(__file__));config.background_color=GROUND
for w in(400,500):manimpango.register_font(os.path.join(H,'fonts',f'FiraSans-{w}.ttf'))
A=json.loads(open(os.path.join(H,'..','data','array.js'),encoding='utf-8').read().split('=',1)[1].strip().rstrip(';'))
C=A['c'];MICS=np.array(A['mics']);GRID=np.array(A['grid'])
def T(s,px=32,color=INK):   # px = size on the 1920 x 1080 stage; drawn large and scaled so letter spacing stays even
    return Text(s,font='Fira Sans',font_size=96,color=color).scale(px/1.875/96)
def line(xs,ys,color=INK,width=3,opacity=1):
    m=VMobject(stroke_color=color,stroke_width=width,stroke_opacity=opacity);m.set_points_as_corners(np.c_[xs,ys,np.zeros(len(xs))]);return m
