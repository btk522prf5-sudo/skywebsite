uniform sampler2D city, sky, deck, mist, flow;
uniform float phase, travel, reveal, aspect;
uniform vec2 pan;
in vec2 pos;
out vec4 color;
const float tau=6.283185307;

// Two staggered parcels of air share optical density. Only the parcel with
// zero weight resets, keeping the wind direction continuous across the loop.
vec3 drift(sampler2D plate, vec2 p, float clock, vec2 wind){
  float t=fract(clock);
  vec2 a=p-wind*(t-.5);
  vec2 b=p-wind*(fract(t+.5)-.5);
  return mix(texture(plate,b).rgb,texture(plate,a).rgb,.5-.5*cos(t*tau));
}
void main(){
  float t=fract(phase), s=sin(t*tau), c=cos(t*tau);
  float x=pos.x, y=pos.y;
  float phone=1.-smoothstep(.68,1.4,aspect);
  float cover=1.-reveal;
  float fly=travel*(.67+.35*travel);
  float base=max(mix(1.03,.79,phone),aspect/(.974*1.777));
  float height=base+.11*travel;
  float span=min(.986,aspect/(height*1.777));
  float center=mix(.5,.697,smoothstep(.08,.48,1.-aspect/(base*1.777)));
  center=min(center,.994-.5*span);
  // The skyline is a rigid surface. Only pointer and departure dolly affect it.
  vec2 st=vec2((x-.5)*span+center+pan.x*.002,
    (y-.35-.075*phone+.05*travel+pan.y*.002)/height+.17);
  vec3 kl=texture(city,st).rgb;
  vec2 skyUV=vec2(.04+.92*x+.008*s,.03+.94*y+.002*c+.025*travel);
  vec3 air=texture(sky,skyUV).rgb;
  air=mix(air,vec3(.105,.385,.56)+y*vec3(.52,.48,.43),.62);
  air*=.86+.14*smoothstep(0.,.43,y);
  vec3 col=mix(air,kl,smoothstep(-.035,.17,st.y));
  col=mix(col,vec3(.93,.95,.99),.33*smoothstep(.46,.70,st.y));
  float light=max(0.,1.-length((pos-vec2(.077,.658))*vec2(1.5,2.1)));
  col+=vec3(1.,.65,.24)*light*light*.15;
  float u=(x-.5)*mix(.80,.38,phone)+.5+pan.x*.011;
  float h=y+fly*.78;
  if(h>.15){
    // Seeded, seamless velocity field. Horizontal shear breaks up wispy edges.
    vec3 n=texture(flow,vec2(u*1.84-t-.43*reveal,h*1.64+.06*s)).rgb-.5;
    vec3 f=texture(flow,vec2(u*3.5-t-.75*reveal,h*3.1+.07*c)+n.xy*.065).rgb-.5;
    vec2 curl=.059*n.xy+.018*f.xy;
    float z=h-.052*phone-.009*pan.y;
    vec2 p=vec2(u*.79+.10-.21*reveal, (z-.46-.145*reveal)*1.98+.5);
    float back=drift(mist,p+curl,t,vec2(.25,-.036)).r;
    vec2 q=vec2(.81-.65*u+.13*reveal,(z-.495-.10*reveal)*1.57+.5);
    float middle=drift(mist,q+curl.yx,t+.27,vec2(-.32,-.07)).r;
    float heightNoise=.26*n.z+.045*f.z;
    float belt=smoothstep(.302,.388,z+heightNoise-.195*reveal);
    float thick=cover*cover*(.7+cover*2.1)*belt;
    // Dense atmospheric extinction hides the distant spires at the start.
    col=mix(col,air,smoothstep(.69,1.,cover)*smoothstep(.29,.343,z));
    float density=thick+(back*2.85+middle*2.5)*(.065+cover*cover*1.35);
    density*=1.+.72*n.z+.4*f.x;
    density*=smoothstep(.292,.384,z+.079*n.x);
    vec3 sun=vec3(1.,.975,.926);
    vec3 shade=vec3(.632,.735,.88);
    vec3 vapor=mix(shade,sun,clamp(.23+.56*back+.23*middle+.17*(1.-u)+.26*n.y+.095*f.z,.0,1.));
    col=mix(col,vapor,1.-exp(-density));
    // A slender broken stream at mid-facade height drifts across the gap.
    vec2 ribbon=vec2(fract(1.54*u-t-.19*reveal+.77),
                     .49+(z-.554+.045*(u-.5)-.062*reveal)*3.05);
    ribbon.y+=curl.y*2.+.034*s;
    float wisp=texture(mist,vec2(.08+.86*ribbon.x+curl.x,ribbon.y)).r;
    wisp*=smoothstep(0.,.16,min(ribbon.x,1.-ribbon.x));
    float ribbonDepth=smoothstep(.085,.78,wisp);
    col=mix(col,mix(vec3(.84,.895,.955),sun,wisp),ribbonDepth*.72);
    // View over the lower cloud field. Closest fragments move fastest.
    float edge=.81-.274*cover+.02*phone;
    float depth=h-edge+.065*n.y+.022*f.y;
    vec2 d=vec2(u-.035*reveal,.47+max(depth,0.)*.90);
    vec3 floorCloud=drift(deck,d+curl*.23,t+.1,vec2(.082+.11*max(depth,0.),-.018));
    floorCloud=mix(floorCloud,vec3(.88,.94,1.),.17);
    col=mix(col,floorCloud,smoothstep(-.086,.095,depth));
    float front=drift(mist,vec2(.23+.47*u-.23*reveal,
      (h+.31*fly-.783+.13*cover)*2.03+.49)+curl*.8,t+.55,vec2(.34,-.058)).r;
    col=mix(col,mix(vec3(.8,.865,.93),sun,front),1.-exp(-1.45*front));
  }
  col=mix(col,vec3(1.),smoothstep(.825,.99,y+fly*.97));
  color=vec4(col,1.);
}
