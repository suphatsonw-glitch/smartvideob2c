/*!
 * ทรานซิชัน GPU ชุดเสริม สำหรับแอพตัดต่อคลิป (smartvideob2c) — v1.0
 * เขียนรูปแบบเดียวกับ GLFX ในแอพ: key: ['ชื่อไทย', 'GLSL ที่มีฟังก์ชัน vec4 transition(vec2 uv)']
 * ใช้ตัวแปรเดียวกับแอพ: progress, ratio, getFromColor(), getToColor()  (uv เริ่มที่มุมซ้ายล่าง)
 * ไม่ซ้ำกับ 24 แบบที่แอพมีอยู่แล้ว
 * จัดทำโดย Suphason.w
 */
(function (g) {
  var RND = 'float rnd(vec2 co){return fract(sin(dot(co,vec2(12.9898,78.233)))*43758.5453);}\n';
  var SM = 'float sm(float x){x=clamp(x,0.,1.);return x*x*(3.-2.*x);}\n';
  var BLK = 'const vec4 BLK=vec4(0.,0.,0.,1.);bool out01(vec2 p){return p.x<0.||p.x>1.||p.y<0.||p.y>1.;}\n';
  var BNC = 'float bnc(float x){float n=7.5625,d=2.75;if(x<1./d)return n*x*x;if(x<2./d){x-=1.5/d;return n*x*x+.75;}if(x<2.5/d){x-=2.25/d;return n*x*x+.9375;}x-=2.625/d;return n*x*x+.984375;}\n';

  // [ชื่อ, GLSL, เสียงคู่ที่แนะนำ, ความยาวแนะนำ (วินาที)]
  var T = {
    /* --- ปาด / ดัน หลายทิศ (ของเดิมมีปาดซ้าย→ขวา และเลื่อนไปซ้าย) --- */
    wiperl:  ['ปาดจากขวา', SM + 'vec4 transition(vec2 uv){float e=sm(progress)*1.08-.04;return mix(getFromColor(uv),getToColor(uv),1.-smoothstep(e-.03,e+.03,1.-uv.x));}', 'fx_quickWhoosh', 0.45],
    wipeup:  ['ปาดขึ้น', SM + 'vec4 transition(vec2 uv){float e=sm(progress)*1.08-.04;return mix(getFromColor(uv),getToColor(uv),1.-smoothstep(e-.03,e+.03,uv.y));}', 'fx_swooshUp', 0.45],
    wipedown:['ปาดลง', SM + 'vec4 transition(vec2 uv){float e=sm(progress)*1.08-.04;return mix(getFromColor(uv),getToColor(uv),1.-smoothstep(e-.03,e+.03,1.-uv.y));}', 'fx_swooshDown', 0.45],
    wipediag:['ปาดทแยง', SM + 'vec4 transition(vec2 uv){float e=sm(progress)*1.12-.06;float v=(uv.x+1.-uv.y)*.5;return mix(getFromColor(uv),getToColor(uv),1.-smoothstep(e-.03,e+.03,v));}', 'fx_quickWhoosh', 0.5],
    pushright:['ดันไปขวา', SM + 'vec4 transition(vec2 uv){float e=sm(progress);float x=uv.x-e;if(x>=0.)return getFromColor(vec2(x,uv.y));return getToColor(vec2(x+1.,uv.y));}', 'fx_quickWhoosh', 0.45],
    pushup:  ['ดันขึ้น', SM + 'vec4 transition(vec2 uv){float e=sm(progress);float y=uv.y-e;if(y>=0.)return getFromColor(vec2(uv.x,y));return getToColor(vec2(uv.x,y+1.));}', 'fx_swooshUp', 0.45],
    pushdown:['ดันลง', SM + 'vec4 transition(vec2 uv){float e=sm(progress);float y=uv.y+e;if(y<=1.)return getFromColor(vec2(uv.x,y));return getToColor(vec2(uv.x,y-1.));}', 'fx_swooshDown', 0.45],

    /* --- 3 มิติ / พลิก --- */
    cube:    ['ลูกบาศก์หมุน', SM + 'vec4 transition(vec2 uv){float e=sm(progress);float s=1.-e;if(uv.x<s)return vec4(getFromColor(vec2(uv.x/max(s,1e-4),uv.y)).rgb*(1.-e*.65),1.);return vec4(getToColor(vec2((uv.x-s)/max(e,1e-4),uv.y)).rgb*(1.-s*.65),1.);}', 'fx_doubleWhoosh', 0.6],
    cubev:   ['ลูกบาศก์หมุนขึ้น', SM + 'vec4 transition(vec2 uv){float e=sm(progress);float s=1.-e;if(uv.y>e)return vec4(getFromColor(vec2(uv.x,(uv.y-e)/max(s,1e-4))).rgb*(1.-e*.65),1.);return vec4(getToColor(vec2(uv.x,uv.y/max(e,1e-4))).rgb*(1.-s*.65),1.);}', 'fx_swooshUp', 0.6],
    flip:    ['พลิกการ์ด', SM + BLK + 'vec4 transition(vec2 uv){float q=sm(progress<.5?1.-progress*2.:progress*2.-1.);vec2 p=vec2((uv.x-.5)/max(q,1e-4)+.5,uv.y);if(out01(p))return BLK;float k=.35+.65*q;return progress<.5?vec4(getFromColor(p).rgb*k,1.):vec4(getToColor(p).rgb*k,1.);}', 'fx_pageFlip', 0.55],
    squeeze: ['บีบแล้วขยาย', SM + BLK + 'vec4 transition(vec2 uv){float q=sm(progress<.5?1.-progress*2.:progress*2.-1.);vec2 p=vec2(uv.x,(uv.y-.5)/max(q,.002)+.5);if(out01(p))return BLK;return progress<.5?getFromColor(p):getToColor(p);}', 'fx_zap', 0.45],
    tvoff:   ['ปิด-เปิดทีวี', BLK + 'vec4 transition(vec2 uv){if(progress<.5){float q=progress*2.;if(q<.6){float k=max(1.-pow(q/.6,3.),.004);vec2 p=vec2(uv.x,(uv.y-.5)/k+.5);if(out01(p))return BLK;return vec4(mix(getFromColor(p).rgb,vec3(1.),1.-k),1.);}float r=1.-(q-.6)/.4;r=r*r;if(abs(uv.y-.5)<.004&&abs(uv.x-.5)<max(r*.5,.004))return vec4(1.);return BLK;}float o=1.-pow(1.-(progress-.5)*2.,3.);vec2 p=(uv-.5)/vec2(max(o,.004),max(o*o,.004))+.5;if(out01(p))return BLK;return getToColor(p);}', 'fx_zap', 0.7],
    swing:   ['ภาพหล่นแกว่ง', 'vec4 transition(vec2 uv){float e=progress*progress*progress;float t=e*1.5708;vec2 d=(uv-vec2(0.,1.))*vec2(ratio,1.);d.y+=e*.4;vec2 a=vec2(d.x*cos(t)-d.y*sin(t),d.x*sin(t)+d.y*cos(t));vec2 p=a/vec2(ratio,1.)+vec2(0.,1.);if(p.x>=0.&&p.x<=1.&&p.y>=0.&&p.y<=1.)return getFromColor(p);return vec4(getToColor(uv).rgb*(.5+.5*progress),1.);}', 'fx_swooshDown', 0.7],
    bounce:  ['ตกลงมาเด้ง', BNC + 'vec4 transition(vec2 uv){float off=1.-bnc(progress);if(uv.y>=off)return getToColor(vec2(uv.x,uv.y-off));return getFromColor(uv);}', 'fx_boing', 0.8],
    zoomout: ['ซูมถอยออก', SM + BLK + 'vec4 transition(vec2 uv){float e=sm(progress);vec2 pa=(uv-.5)/mix(1.,.6,e)+.5;vec4 a=out01(pa)?BLK:getFromColor(pa);vec4 b=getToColor((uv-.5)/mix(2.6,1.,e)+.5);return mix(a,b,1.-pow(1.-progress,3.));}', 'fx_suck', 0.55],
    shake:   ['กระแทกสั่น', RND + 'vec4 transition(vec2 uv){if(progress<.12)return getFromColor(uv);float q=(progress-.12)/.88;float a=(1.-q)*(1.-q)*.04;float f=floor(progress*60.);vec2 o=vec2(rnd(vec2(f,1.))-.5,rnd(vec2(f,2.))-.5)*2.*a;vec2 p=(uv-.5)/(1.+.06*(1.-q))+.5+o;vec4 c=getToColor(clamp(p,0.,1.));return vec4(mix(c.rgb,vec3(1.),max(0.,1.-q*5.)*.9),1.);}', 'fx_hit', 0.6],

    /* --- รูปทรง --- */
    circleclose:['วงกลมปิด', SM + 'vec4 transition(vec2 uv){float r=length((uv-.5)*vec2(ratio,1.));float m=sqrt(ratio*ratio+1.)/2.;float e=(1.-sm(progress))*m;return mix(getToColor(uv),getFromColor(uv),1.-smoothstep(e-.01,e+.01,r));}', 'fx_suck', 0.55],
    iris:    ['ม่านตาปิด-เปิด', SM + 'vec4 transition(vec2 uv){float R=sqrt(ratio*ratio+1.)/2.;float r=length((uv-.5)*vec2(ratio,1.));float k=sm(progress<.5?1.-progress*2.:progress*2.-1.)*R;vec4 c=progress<.5?getFromColor(uv):getToColor(uv);return mix(c,vec4(0.,0.,0.,1.),smoothstep(k-.005,k+.005,r));}', 'fx_boing', 0.8],
    diamond: ['ข้าวหลามตัด', SM + 'vec4 transition(vec2 uv){vec2 d=abs(uv-.5);float s=sm(progress)*1.04;return mix(getFromColor(uv),getToColor(uv),1.-smoothstep(s-.02,s,d.x+d.y));}', 'fx_bubble', 0.5],
    star:    ['ดาวหมุน', SM + 'vec4 transition(vec2 uv){vec2 d=(uv-.5)*vec2(ratio,1.);float a=atan(d.y,d.x)+progress*3.14159;float seg=1.2566371;float f=abs(mod(a,seg)/seg-.5)*2.;float s=sm(progress)*1.7*max(ratio,1.);float R=s*mix(.45,1.,f*f);return mix(getFromColor(uv),getToColor(uv),1.-smoothstep(R-.01,R+.01,length(d)));}', 'fx_levelUp', 0.7],
    ink:     ['หยดหมึก', RND + SM + 'vec4 transition(vec2 uv){vec2 p=uv*vec2(ratio,1.);float m=0.;for(int i=0;i<9;i++){float fi=float(i);vec2 c=vec2(rnd(vec2(fi,1.))*ratio,rnd(vec2(fi,2.)));float l=sm((progress-rnd(vec2(fi,3.))*.4)/.6);float r=l*(.45+rnd(vec2(fi,4.))*.55)*max(ratio,1.);m=max(m,1.-smoothstep(r-.01,r+.01,length(p-c)));}m=max(m,smoothstep(.85,1.,progress));return mix(getFromColor(uv),getToColor(uv),m);}', 'fx_bubble', 0.8],

    /* --- ลวดลาย --- */
    checker: ['ตารางหมากรุก', SM + 'vec4 transition(vec2 uv){vec2 g=vec2(8.*ratio,8.);vec2 c=floor(uv*g);float l=sm((progress-mod(c.x+c.y,2.)*.4)/.6);vec2 f=abs(fract(uv*g)-.5);return max(f.x,f.y)<=l*.501?getToColor(uv):getFromColor(uv);}', 'fx_typeKey', 0.6],
    columns: ['แท่งไล่ลงมา', 'vec4 transition(vec2 uv){float i=floor(uv.x*8.);float l=clamp((progress-i*.06)/.58,0.,1.);l=1.-pow(1.-l,3.);float off=1.-l;if(uv.y>=off)return getToColor(vec2(uv.x,uv.y-off));return getFromColor(uv);}', 'fx_quickWhoosh', 0.7],
    rows:    ['แถวสลับข้าง', 'vec4 transition(vec2 uv){float i=floor((1.-uv.y)*6.);float l=clamp((progress-i*.07)/.6,0.,1.);l=1.-pow(1.-l,3.);float dir=mod(i,2.)<.5?-1.:1.;float x=uv.x-dir*(1.-l);if(x>=0.&&x<=1.)return getToColor(vec2(x,uv.y));return getFromColor(uv);}', 'fx_doubleWhoosh', 0.7],
    blinds:  ['มู่ลี่แนวนอน', SM + 'vec4 transition(vec2 uv){return fract((1.-uv.y)*10.)<sm(progress)*1.001?getToColor(uv):getFromColor(uv);}', 'fx_quickWhoosh', 0.55],
    blindsv: ['มู่ลี่แนวตั้ง', SM + 'vec4 transition(vec2 uv){return fract(uv.x*10.*ratio/1.7778)<sm(progress)*1.001?getToColor(uv):getFromColor(uv);}', 'fx_quickWhoosh', 0.55],

    /* --- แสง / สี --- */
    rgbsplit:['แยกสี RGB', 'vec4 transition(vec2 uv){float s=sin(progress*3.14159);float k=.035*s;float m=smoothstep(.3,.7,progress);vec2 o=vec2(k,0.),q=vec2(0.,k*.3);return vec4(mix(getFromColor(uv-o).r,getToColor(uv-o).r,m),mix(getFromColor(uv+q).g,getToColor(uv+q).g,m),mix(getFromColor(uv+o).b,getToColor(uv+o).b,m),1.);}', 'fx_warp', 0.5],
    filmburn:['ฟิล์มไหม้', 'vec4 transition(vec2 uv){float s=sin(progress*3.14159);vec4 c=mix(getFromColor(uv),getToColor(uv),smoothstep(.3,.7,progress));vec2 cc=vec2(.3+.4*progress,.55);float g=clamp(1.-length((uv-cc)*vec2(ratio,1.))/(.3+s*.9),0.,1.);vec3 b=clamp(mix(vec3(.85,.18,0.),vec3(1.,.95,.8),g*g)*g*s*1.4,0.,1.);return vec4(1.-(1.-c.rgb)*(1.-b),1.);}', 'fx_reverse', 0.8],
    kaleido: ['กระจกหมุน', 'vec4 transition(vec2 uv){float s=sin(progress*3.14159);vec2 d=(uv-.5)*vec2(ratio,1.);float a=atan(d.y,d.x);float r=length(d);float seg=1.0471976;float ka=abs(mod(a+progress*3.,seg)-seg*.5);vec2 k=vec2(cos(ka),sin(ka))*r;k.x/=ratio;vec2 p=clamp(mix(uv,k+.5,s),0.,1.);return mix(getFromColor(p),getToColor(p),smoothstep(.4,.6,progress));}', 'sfx_sparkle', 0.8]
  };

  var GLFX = {}, SFX = {}, DUR = {};
  Object.keys(T).forEach(function (k) { GLFX[k] = [T[k][0], T[k][1]]; SFX['gl:' + k] = T[k][2]; DUR['gl:' + k] = T[k][3]; });
  g.FX_GLFX = GLFX;     // รวมเข้า GLFX ของแอพ
  g.FX_GL_SFX = SFX;    // เสียงคู่ที่แนะนำ (key = 'gl:ชื่อ')
  g.FX_GL_DUR = DUR;    // ความยาวแนะนำ ใช้รวมเข้า TDUR
})(typeof window !== 'undefined' ? window : this);
