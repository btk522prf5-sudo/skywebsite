"""Verify decoded frame count, loop seam, sunset hue change and white page handoff."""
from pathlib import Path
import subprocess
import sys
import numpy as np

for file in map(Path,sys.argv[1:]):
    w,h = (180,320) if 'mobile' in file.name else (320,180)
    raw = subprocess.check_output(['ffmpeg','-v','error','-threads','2','-i',str(file),
        '-vf',f'scale={w}:{h}:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'])
    frames = np.frombuffer(raw,dtype=np.uint8).reshape(-1,h,w,3)
    scrub = file.parent.name == "sky"
    assert len(frames)==(175 if scrub else 336), (file,len(frames))
    prev=frames[0 if scrub else -1].astype(float)
    changes=[]
    for f in frames:
        changes.append(np.abs(f-prev).mean())
        prev=f.astype(float)
    bottom=frames[:,-1].mean(axis=(1,2)).min()
    start,peak=frames[[0,174 if scrub else 168],h//2:2*h//3].mean(axis=(1,2))
    warmth=(peak[0]-peak[2])-(start[0]-start[2])
    print(file,'frames',len(frames),'start, median, max delta' if scrub else 'seam, median, max delta',np.round([changes[0],np.median(changes),max(changes)],2),
          'white floor',round(bottom,1),'red minus blue shift',round(warmth,1),flush=True)
    assert changes[0]<2 and max(changes)<5 and bottom>248 and warmth>34
