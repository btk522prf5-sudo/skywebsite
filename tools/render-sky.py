"""Render the website shader. Run from the clinic root with ModernGL, Pillow and FFmpeg."""
import argparse
import os
import subprocess
from pathlib import Path

import moderngl as gl
from PIL import Image

parser = argparse.ArgumentParser()
parser.add_argument("format", choices=["wide", "mobile"])
parser.add_argument("--fallback", action="store_true", help="Leave the opening veil to the browser")
parser.add_argument("--out", type=Path, default=Path("renders"))
args = parser.parse_args()
args.out.mkdir(parents=True, exist_ok=True)
assets = Path("assets/sky")
width, height = (1920, 1080) if args.format == "wide" else (720, 1280)
fps, duration = 24, 14
os.environ.setdefault("MESA_SHADER_CACHE_DIR", "/tmp")
ctx = gl.create_standalone_context(backend="egl") if os.name=="posix" and Path("/proc").exists() else gl.create_standalone_context()
program = ctx.program(vertex_shader="""#version 330
out vec2 pos;
void main(){
  pos=vec2(gl_VertexID==1?2:0, gl_VertexID==2?2:0);
  gl_Position=vec4(pos*2.-1.,0.,1.);
}""", fragment_shader="#version 330\n"+Path("sky.glsl").read_text())
plane = ctx.vertex_array(program, [])
textures = []
for i, name in enumerate(["city","sky","deck","mist","flow"]):
    image = Image.open(assets/(name+".webp")).convert("RGBA")
    tex = ctx.texture(image.size, 4, image.tobytes())
    tex.repeat_x = tex.repeat_y = name=="flow"
    tex.use(i)
    textures.append(tex)
    program[name] = i
target = ctx.simple_framebuffer((width,height), components=3)
target.use()
program["aspect"] = width/height
program["reveal"] = float(args.fallback)
def frame(t):
    program["phase"] = (.25+t)%1
    plane.render(vertices=3)
    return target.read(components=3)

stem = args.out/args.format
count = fps*duration
assert frame(0)==frame(1), "Loop endpoints differ"
cmd = ["ffmpeg","-loglevel","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{width}x{height}",
       "-r",str(fps),"-i","-","-pix_fmt","yuv420p","-c:v","libx264","-threads","2","-preset","veryfast",
       "-crf","18","-movflags","+faststart",str(stem)+".mp4"]
with subprocess.Popen(cmd, stdin=subprocess.PIPE) as pipe:
    for i in range(count):
        pipe.stdin.write(frame(i/count))
        if i%48==0: print(stem,i,flush=True)
    pipe.stdin.close()
    if pipe.wait(): raise RuntimeError("MP4 encoding failed")
subprocess.run(["ffmpeg","-loglevel","error","-y","-i",str(stem)+".mp4","-c:v","libvpx-vp9",
                "-b:v","0","-crf","28","-row-mt","1","-threads","2","-tile-columns","2",
                "-deadline","realtime","-cpu-used","6",str(stem)+".webm"],check=True)
