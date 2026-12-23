"""Write ../data/array.js for the slides and the Manim scenes, from the real board and the array files.
Run from the repository root: sh tools/pcbkit/kpy.sh science-and-computing/sound-camera-v1/talk/scenes/export_data.py"""
import json,os,pcbnew
H=os.path.dirname(os.path.abspath(__file__));R=os.path.join(H,'..','..')
b=pcbnew.LoadBoard(os.path.join(R,'sound-camera-v1.kicad_pcb'));mm=pcbnew.ToMM;pt=lambda v:[round(mm(v.x)-100,3),round(mm(v.y)-60,3)]
tr={n:[] for n in('D0','CLK0')};names=set()
for t in b.GetTracks():
    n=t.GetNetname().split('/')[-1];names.add(n)
    if n in tr and t.GetClass()!='PCB_VIA':tr[n].append([*pt(t.GetStart()),*pt(t.GetEnd()),b.GetLayerName(t.GetLayer())])
led={f.GetReference():pt(f.GetPosition()) for f in b.GetFootprints() if f.GetReference()[0]=='D' and f.GetReference()[1:].isdigit()}
mic=json.load(open(os.path.join(R,'work','mics.json')))[1]
mk={f.GetReference():pt(f.GetPosition()) for f in b.GetFootprints() if f.GetReference().startswith('MK')}
led.pop('D65',None)   # status light, not part of the display
grid=[[5+90*i/7,14+72*j/3] for i in range(8) for j in range(4)]
at={r:pt(b.FindFootprintByReference(r).GetPosition()) for r in('U1','U6','J1','U2','U4','MK1','MK2')}
d=dict(mics=mic,grid=grid,leds=[[22+8*i,16+8*j] for j in range(8) for i in range(8)],tracks=tr,at=at,c=343)
open(os.path.join(H,'..','data','array.js'),'w',newline='\n').write('window.ARRAY = '+json.dumps(d)+';\n')
print('leds on board',len(led),sorted(led.items(),key=lambda q:q[1])[:2],'| match grid',sorted(map(tuple,(map(round,p) for p in led.values())))==sorted(map(tuple,d['leds'])))
print('mics match board',sum(min(abs(p[0]-q[0])+abs(p[1]-q[1]) for q in mk.values())<1 for p in mic),'segments',{k:len(v) for k,v in tr.items()},at)
if not all(tr.values()):print(sorted(names)[:40])
