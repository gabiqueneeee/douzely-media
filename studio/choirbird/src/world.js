import * as THREE from 'three';
import { WORLDS, PITCH, RIBBON } from './worlds.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { birdGeometry } from './bird.js';
import { BIRDS } from './flock.js';
THREE.ColorManagement.enabled = false;
const col = (h) => new THREE.Color(h);
// Corners shared by several triangles are worked out once instead of up to six times. Same picture, a fraction of the work on a phone.
const weld = (g, src) => { const b = new THREE.BufferGeometry(); for (const n in src) b.setAttribute(n, src[n]); const m = mergeVertices(b, 1e-4); for (const n in m.attributes) g.setAttribute(n, m.attributes[n]); g.setIndex(m.index); return g; };
// where each bird flies during the concert: beside, above and just behind the leader
const SHOW = [null, [-3.4, 1.2, -1], [2.2, 2.6, -2], [-5.5, 3.4, 2], [4.4, 0.2, 1], [-1.6, -1.6, 3], [1.2, 4.6, 3], [-7.6, 0.6, 4.5]];
const STEP = 0.62; // height of one half step in the world
const NOISE = /* glsl */`
float h1(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float px(float z){ return sin(z*.011)*13.+sin(z*.0047+1.3)*17.; }
uniform float uValley,uTall;
float land(vec2 p){
  float d=abs(p.x-px(p.y));
  float r=1.-abs(vn(p*.021+7.)*2.-1.); float r2=1.-abs(vn(p*.052+31.)*2.-1.);
  float m=r*r*25.+r2*7.*r+vn(p*.013)*9.;
  float e=smoothstep(uValley*.6,uValley+52.,d);
  return -7.4+e*(m*uTall+4.)+smoothstep(uValley*.4,uValley,d)*1.6+vn(p*.2)*.5*e;
}`;
export const pathX = (z) => Math.sin(z * 0.011) * 13 + Math.sin(z * 0.0047 + 1.3) * 17;

const DOT = /* glsl */`
uniform float uDot;
float dots(){ vec2 p=mat2(.7071,.7071,-.7071,.7071)*gl_FragCoord.xy/uDot; vec2 q=fract(p)-.5; return length(q)*1.35; } // 0 in the middle of a dot, about 1 between dots
float tone(float v,float edge,float soft){ return step(dots(),clamp((v-edge)/(soft*.34)+.5,0.,1.)*1.02); }`;
const FOG = /* glsl */`
uniform vec3 uFar;
vec3 fog(vec3 c,float d){ float f=clamp((d-45.)/330.,0.,1.); f=floor(pow(f,.75)*6.+.5)/6.; return mix(c,uFar,f*.94); }`;

export class World {
  constructor(canvas, { pixel = 2, preserve = false, alpha = false } = {}) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha, powerPreference: 'high-performance', preserveDrawingBuffer: preserve });
    this.r.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.maxPixel = pixel;
    this.scene = new THREE.Scene();
    this.cam = new THREE.PerspectiveCamera(46, 1, 0.3, 900);
    this.z = 0; this.speed = 7; this.time = 0; this.level = 0; this.y = 0; this.ty = 0; this.vy = 0;
    this.shot = { yaw: 0.66, back: 14.5, up: 3.7, ahead: 5.4, fov: 46, lift: 2.3 };
    this.cur = { ...this.shot };
    this.base = 0;
    this.U = {
      uTime: { value: 0 }, uNear: { value: 27 }, uLevel: { value: 0 }, uValley: { value: 17 }, uTall: { value: 1 }, uFar: { value: col('#fff') }, uSunDir: { value: new THREE.Vector3(-0.55, 0.42, -0.72).normalize() },
      uSky: { value: Array.from({ length: 6 }, () => col('#fff')) }, uSun: { value: Array.from({ length: 4 }, () => col('#fff')) }, uSunAt: { value: new THREE.Vector2(0.6, 0.4) }, uAspect: { value: 1 }, uHor: { value: 0.4 },
      uStrata: { value: Array.from({ length: 4 }, () => col('#fff')) }, uShade: { value: col('#000') }, uWater: { value: [col('#000'), col('#fff')] }, uTree: { value: [col('#000'), col('#000')] }, uOff: { value: new THREE.Vector2() }, uInk: { value: col('#000') }, uPaper: { value: col('#fff') },
      uPitch: { value: PITCH.map(col) }, uRib: { value: RIBBON.map(col) }, uDot: { value: 5 }, uRays: { value: 0 }, uStars: { value: 0 }, uN: { value: 5 }, uCloud: { value: [col('#fff'), col('#fff')] }, uFlower: { value: [col('#fff'), col('#fff'), col('#fff')] }, uArch: { value: 1 }, uBird: { value: new THREE.Vector4() }, uSunXZ: { value: new THREE.Vector2(-0.5, -0.8) }, uCam: { value: new THREE.Vector3() }, uBloom: { value: null },
    };
    this.bloomTex(); this.sky(); this.ground(); this.trees(); this.flowers(); this.arches(); this.clouds(); this.balloons(); this.ribbon(); this.bars(); this.gates(); this.birds(); this.sparks();
    this.setWorld(0); this.resize();
  }
  mat(o) { return new THREE.ShaderMaterial({ ...o, uniforms: { ...this.U, ...(o.uniforms || {}) } }); }
  sky() {
    const m = this.mat({
      depthWrite: false,
      vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,.99998,1.); }',
      fragmentShader: `${DOT} varying vec2 v; uniform vec3 uSky[6],uSun[4]; uniform vec2 uSunAt; uniform float uAspect,uHor,uLevel,uTime,uRays,uStars;
      float hh(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
      void main(){
        float y=(v.y-uHor)/(1.02-uHor); y+=.018*sin(v.x*5.+uTime*.05)+.01*sin(v.x*11.-uTime*.07);
        float k=clamp((1.-y)*5.6,0.,5.); float fi=floor(k); int i=int(fi); int j=min(i+1,5);
        vec3 c=uSky[i]; float e=fract(k); if(e>.9&&j!=i) c=mix(c,uSky[j],step(dots(),(e-.9)*7.)); // dots where one band meets the next
        vec2 g=vec2(v.x*uAspect,v.y)*26.; vec2 gi=floor(g),gf=fract(g)-.5; float r0=hh(gi); 
        if(uStars>0.&&r0>.72&&y>.24){ vec2 o=(vec2(hh(gi+3.1),hh(gi+7.7))-.5)*.6; vec2 q=abs(gf-o); float tw=.6+.4*sin(uTime*(1.+r0*2.)+r0*40.); float sz=(.10+.24*hh(gi+1.7))*tw*min(uStars,1.2); if(q.x*q.y*60.+q.x+q.y<sz) c=uSun[0]; }
        vec2 p=(v-uSunAt)*vec2(uAspect,1.); if(uAspect<1.) p/=.92; float d=length(p);
        float pu=1.+uLevel*.16; float R=.15*pu;
        if(uRays>.01){ float an=atan(p.y,p.x)+uTime*.035; float ray=step(.5,fract(an*14./6.2832)); float reach=uRays*1.7; float f=smoothstep(reach,reach*.25,d); c=mix(c,uSun[1],ray*step(dots(),f*.95)*.55*uRays); }
        if(d<R*3.2+uLevel*.10){ float r=d/R; 
          if(r<1.) c=uSun[0]; else if(r<1.42) c=uSun[1]; else if(r<1.6) c=uSky[4]; else if(r<1.98) c=uSun[2]; else if(r<2.2) c=mix(uSky[3],uSun[1],.35); else if(r<2.5) c=uSun[3]; else if(uLevel>.3&&r<2.5+uLevel*.18) c=uSun[1]; }
        gl_FragColor=vec4(c,1.); }`,
    });
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; q.renderOrder = 10; this.scene.add(q);
  }
  // a soft paper grain over everything, like a printed sleeve
  paper() {
    const n = 192, d = new Uint8Array(n * n * 4); for (let i = 0; i < n * n; i++) { const v = Math.random(), k = v < 0.5 ? 0 : 255; d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = k; d[i * 4 + 3] = Math.pow(Math.abs(v - 0.5) * 2, 3) * 255; }
    const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
    const m = this.mat({ transparent: true, depthTest: false, depthWrite: false, uniforms: { uG: { value: t }, uK: { value: 1 } }, vertexShader: 'void main(){ gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'uniform sampler2D uG; uniform float uK; void main(){ vec4 g=texture2D(uG,gl_FragCoord.xy/(192.*uK)); gl_FragColor=vec4(g.rgb,g.a*.075); }' });
    this.grain = m; const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; q.renderOrder = 50; this.scene.add(q);
  }
  ground() {
    // A sheet of land that travels with the bird. Heights are worked out on the graphics chip.
    const nx = 150, nz = 190, w = 520, l = 620, pos = [];
    const gx = (i) => { const u = (i / nx) * 2 - 1; return Math.sign(u) * Math.pow(Math.abs(u), 1.5) * w * 0.5; };
    const gz = (j) => { const u = j / nz; return 60 - Math.pow(u, 1.45) * l; };
    const ix = []; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) pos.push(gx(i), 0, gz(j));
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, d = a + nx + 1, c = d + 1; if ((i + j) & 1) ix.push(a, b, c, a, c, d); else ix.push(a, b, d, b, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix);
    const m = this.mat({
      vertexShader: `${NOISE} uniform vec2 uOff; varying vec3 vP; varying float vD;
      void main(){ vec3 p=position; p.xz+=uOff; p.x+=0.; p.y=land(p.xz); vP=p; vec4 q=viewMatrix*vec4(p,1.); vD=-q.z; gl_Position=projectionMatrix*q; }`,
      fragmentShader: `${DOT}${FOG} varying vec3 vP; varying float vD; uniform vec3 uStrata[4],uShade,uSunDir,uSun[4]; uniform float uTall;
      void main(){ vec3 n=normalize(cross(dFdx(vP),dFdy(vP))); if(n.y<0.) n=-n;
        float l=dot(n,uSunDir); float b=(vP.y+7.)/(4.6*uTall)+.35*sin(vP.x*.05+vP.z*.035); int i=int(mod(floor(b),4.)); vec3 c=uStrata[i];
        float bf=fract(b); if(bf>.95) c=mix(c,uStrata[int(mod(float(i)+1.,4.))],step(dots(),(bf-.95)*14.));
        if(vP.y<-5.25) c=mix(uStrata[3],uSun[0],.45);
        vec3 d1=mix(c,uShade,.36),d2=mix(c,uShade,.72); float near=1.-smoothstep(120.,200.,vD);
        float a1=mix(step(.42,l),tone(l,.42,.42),near), a2=mix(step(.12,l),tone(l,.10,.30),near);
        c=mix(d2,mix(d1,c,a1),a2); gl_FragColor=vec4(fog(c,vD),1.); }`,
    });
    this.land = new THREE.Mesh(g, m); this.land.frustumCulled = false; this.land.renderOrder = 3; this.scene.add(this.land);
    const wm = this.mat({
      vertexShader: 'uniform vec2 uOff; varying vec3 vP; varying float vD; void main(){ vec3 p=position; p.xz+=uOff; vP=p; vec4 q=viewMatrix*vec4(p,1.); vD=-q.z; gl_Position=projectionMatrix*q; }',
      fragmentShader: `${DOT}${FOG} varying vec3 vP; varying float vD; uniform vec3 uWater[2],uSun[4],uInk,uCam; uniform vec2 uSunXZ; uniform vec4 uBird; uniform float uTime,uLevel,uNear;
      void main(){ float s=sin(vP.z*.9+sin(vP.x*.23+uTime*.4)*2.2+uTime*.8); float t=sin(vP.z*.17-uTime*.25+sin(vP.x*.09)*1.5);
        vec3 c=uWater[0]; if(vD>uNear){ if(s>.72&&t>-.2) c=mix(uWater[0],uWater[1],.55); if(s>.93&&t>.1) c=uSun[1]; } else if(vD>uNear-8.&&s>.86&&t>.0) c=mix(uWater[0],uWater[1],.22);
        // the sun lies down on the water in strips
        vec2 to=normalize(vP.xz-uCam.xz); float off=acos(clamp(dot(to,normalize(uSunXZ)),-1.,1.)); float w=.085*(1.+uLevel*.35)*(.75+.35*sin(vP.z*.31+uTime*.5)); float strip=sin(vP.z*(vD>90.?.35:.75)+uTime*1.1+sin(vP.x*.4)*.6);
        w*=sqrt(clamp((strip+.1)*1.25,0.,1.)); if(vD>uNear+4.&&off<w&&strip>-.1) c=off<w*.42?uSun[0]:off<w*.72?uSun[1]:uSun[2];
        // the bird's shadow
        vec2 b=(vP.xz-uBird.xy); float h=clamp((uBird.z+6.)/14.,0.,1.); float sw=uBird.w*(1.5+h*.5); float sh=min(length(b/vec2(sw,.42)),length(b/vec2(.36,1.1))); if(sh<1.) c=mix(c,uInk,.55-.35*h);
        gl_FragColor=vec4(fog(c,vD),1.); }`,
    });
    const wg = new THREE.PlaneGeometry(520, 680).rotateX(-Math.PI / 2).translate(0, -6.1, -280);
    this.water = new THREE.Mesh(wg, wm); this.water.frustumCulled = false; this.water.renderOrder = 4; this.scene.add(this.water);
  }
  trees() {
    const N = 380, g = new THREE.InstancedBufferGeometry();
    const P = [], K = []; // round tree: a trunk and a ball with one lighter cap
    const ball = new THREE.IcosahedronGeometry(1, 2).attributes.position;
    for (let i = 0; i < ball.count; i++) { P.push(ball.getX(i), ball.getY(i) * 1.25 + 2.3, ball.getZ(i)); K.push(1); }
    const cyl = new THREE.CylinderGeometry(0.12, 0.17, 1.6, 5, 1, true).toNonIndexed().attributes.position;
    for (let i = 0; i < cyl.count; i++) { P.push(cyl.getX(i), cyl.getY(i) + 0.6, cyl.getZ(i)); K.push(0); }
    weld(g, { position: new THREE.Float32BufferAttribute(P, 3), aK: new THREE.Float32BufferAttribute(K, 1) });
    const S = new Float32Array(N * 4); for (let i = 0; i < N * 4; i++) S[i] = Math.random();
    g.setAttribute('aS', new THREE.InstancedBufferAttribute(S, 4)); g.instanceCount = N;
    const m = this.mat({
      vertexShader: `${NOISE} attribute vec4 aS; attribute float aK; uniform vec2 uOff; varying vec3 vP; varying float vD,vK;
      void main(){ float L=260.; float z=uOff.y+40.-mod(aS.x*L+uOff.y,L); // stays put in the world, wraps far behind
        float sd=aS.y<.5?-1.:1.; float d=uValley*.62+pow(aS.z,1.6)*34.; vec2 b=vec2(px(z)+sd*d,z); float h=land(b);
        float s=(.55+aS.w*.95)*(h>9.?0.:1.)*(h<-5.6?0.:1.);
        vec3 p=position*s; p+=vec3(b.x,h-.2,b.y); vP=p; vK=aK; vec4 q=viewMatrix*vec4(p,1.); vD=-q.z; gl_Position=projectionMatrix*q; }`,
      fragmentShader: `${DOT}${FOG} varying vec3 vP; varying float vD,vK; uniform vec3 uTree[2],uShade,uSunDir,uSun[4];
      void main(){ if(vD<9.&&dots()>(vD-5.)/4.) discard; vec3 n=normalize(cross(dFdx(vP),dFdy(vP))); float l=dot(n,uSunDir); vec3 c=vK<.5?uShade:mix(uTree[0],mix(uTree[1],mix(uTree[1],uSun[1],.45),tone(l,.62,.4)),tone(l,.08,.5)); gl_FragColor=vec4(fog(c,vD),1.); }`,
    });
    this.tr = new THREE.Mesh(g, m); this.tr.frustumCulled = false; this.tr.renderOrder = 2; this.scene.add(this.tr);
  }
  // which stretches of the river bank have been woken up, and when
  bloomTex() { const n = 256; this.bn2 = n; this.bl = new Float32Array(n * 4).fill(-99); const t = new THREE.DataTexture(this.bl, n, 1, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; this.U.uBloom.value = t; this.blT = t; }
  slot(z) { return ((Math.floor(-z / 2) % 256) + 256) % 256; }
  bloom(ahead = 16, behind = 4) { for (let z = this.z + behind; z > this.z - ahead; z -= 2) { const i = this.slot(z) * 4; if (this.bl[i] < 0) { this.bl[i] = this.time + Math.max(0, this.z - z) * 0.02; this.blT.needsUpdate = true; } } }
  flowers() {
    const N = 640, P = [], K = [], g = new THREE.InstancedBufferGeometry();
    const v = (x, y, k) => { P.push(x, y, 0); K.push(k); }; // stem, then a round flower drawn in the shader
    v(-0.05, 0, 0); v(0.05, 0, 0); v(0.05, 1, 0); v(-0.05, 0, 0); v(0.05, 1, 0); v(-0.05, 1, 0); for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) v(x, y, 1);
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(K, 1)); const S = new Float32Array(N * 4); for (let i = 0; i < N * 4; i++) S[i] = Math.random(); g.setAttribute('aS', new THREE.InstancedBufferAttribute(S, 4)); g.instanceCount = N;
    const m = this.mat({ side: THREE.DoubleSide,
      vertexShader: `${NOISE} attribute vec4 aS; attribute float aK; uniform vec2 uOff; uniform float uTime; uniform sampler2D uBloom; varying vec2 v; varying float vK,vD,vT,vO;
      void main(){ float L=170.; float z=uOff.y+26.-mod(aS.x*L+uOff.y,L); float sd=aS.y<.5?-1.:1.; float d=uValley*.50+pow(aS.z,1.5)*uValley*.62; vec2 b=vec2(px(z)+sd*d,z); float h=land(b);
        float i=mod(floor(-z/2.),256.); float t=texture2D(uBloom,vec2((i+.5)/256.,.5)).r; float a=t<0.?0.:clamp((uTime-t-aS.w*.35)*1.9,0.,1.); float o=a<=0.?0.:1.+2.2*pow(a-1.,3.)+1.2*pow(a-1.,2.);
        float H=(.7+aS.w*1.25)*(.55+.45*o); float ok=(h<-5.55||h>4.)?0.:1.; vec4 q=viewMatrix*vec4(b.x,h-.1,b.y,1.); float sw=sin(uTime*1.4+aS.x*40.)*.10*H;
        if(aK<.5) q.xy+=vec2(position.x+sw*position.y,position.y*H)*ok; else q.xy+=(vec2(sw,H)+position.xy*(.16+(.30+aS.y*.26)*o))*ok;
        v=position.xy; vK=aK; vT=fract(aS.w*7.); vO=o; vD=-q.z; gl_Position=projectionMatrix*q; }`,
      fragmentShader: `${FOG} varying vec2 v; varying float vK,vD,vT,vO; uniform vec3 uFlower[3],uTree[2],uInk,uPaper;
      void main(){ vec3 c=uTree[0]; if(vK>.5){ float r=length(v),a=atan(v.y,v.x); float pet=.78+.22*cos(a*(vT<.5?6.:8.)); if(r>mix(.9,pet,clamp(vO,0.,1.))) discard; vec3 A=vT<.34?uFlower[0]:vT<.67?uFlower[1]:uFlower[2],B=vT<.34?uFlower[2]:vT<.67?uFlower[0]:uFlower[1]; c=vO<.1?uTree[1]:r<.2?uInk:r<.36?B:r<.46?uPaper:A; } gl_FragColor=vec4(fog(c,vD),1.); }` });
    this.fw = new THREE.Mesh(g, m); this.fw.frustumCulled = false; this.scene.add(this.fw);
  }
  // striped stone arches over the river: the bird flies through them
  arches() {
    const t = new THREE.TorusGeometry(1, 0.13, 7, 26, Math.PI).toNonIndexed(), g = weld(new THREE.InstancedBufferGeometry(), { position: t.attributes.position }); const n = 4; g.setAttribute('aS', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: n }, (_, i) => [i / n, 0.86 + (i % 3) * 0.12]).flat()), 2)); g.instanceCount = n;
    const m = this.mat({ side: THREE.DoubleSide,
      vertexShader: `${NOISE} attribute vec2 aS; uniform vec2 uOff; uniform float uArch; varying vec3 vP,vL; varying float vD; void main(){ float L=760.; float z=uOff.y+50.-mod(aS.x*L+uOff.y+210.,L); float R=(uValley*.5+8.5)*aS.y*uArch; vec3 p=position*vec3(R,R*1.12,R*.9); float e=cos((z)*.011)*.143+cos(z*.0047+1.3)*.08; p.x+=p.z*e; p+=vec3(px(z),-7.2,z); vL=position; vP=p; vec4 q=viewMatrix*vec4(p,1.); vD=-q.z; gl_Position=projectionMatrix*q; }`,
      fragmentShader: `${DOT}${FOG} varying vec3 vP,vL; varying float vD; uniform vec3 uStrata[4],uShade,uSunDir,uPaper; void main(){ if(vD<26.&&dots()>(vD-12.)/13.) discard; vec3 n=normalize(cross(dFdx(vP),dFdy(vP))); if(dot(n,cameraPosition-vP)<0.) n=-n; float l=dot(n,uSunDir); float r=length(vL.xy); int i=int(mod(floor((r-.86)/.09)+floor(vP.y*.0),4.)); vec3 c=uStrata[clamp(int(floor((r-.87)/.065)),0,3)]; if(mod(floor((r-.87)/.0325),4.)==1.) c=uPaper; c=mix(mix(c,uShade,.55),c,tone(l,.0,.8)); gl_FragColor=vec4(fog(c,vD*.8),1.); }` });
    this.ar = new THREE.Mesh(g, m); this.ar.frustumCulled = false; this.scene.add(this.ar);
  }
  // flat-bottomed clouds made of circles, with record grooves in them
  clouds() {
    const N = 16, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); const S = new Float32Array(N * 4); for (let i = 0; i < N; i++) S.set([(i + Math.random() * 0.6) / N, Math.random(), Math.random(), Math.random()], i * 4); g.setAttribute('aS', new THREE.InstancedBufferAttribute(S, 4)); g.instanceCount = N;
    const m = this.mat({ side: THREE.DoubleSide,
      vertexShader: 'attribute vec4 aS; uniform vec2 uOff; uniform float uTime; varying vec2 v; varying float vS,vD; void main(){ float L=620.; float z=uOff.y-60.-mod(aS.x*L+uOff.y*.82+uTime*.6,L); float sd=aS.y<.5?-1.:1.; float w=13.+aS.w*17.; vec3 b=vec3(uOff.x+sd*(24.+aS.z*150.),17.+aS.w*26.+aS.z*16.,z); vec4 q=viewMatrix*vec4(b,1.); q.xy+=position.xy*vec2(w,w*.42); v=position.xy; vS=aS.w*9.+aS.x*20.; vD=-q.z; gl_Position=projectionMatrix*q; }',
      fragmentShader: `${FOG} varying vec2 v; varying float vS,vD; uniform vec3 uCloud[2]; uniform float uTime; void main(){ vec2 p=v*vec2(2.38,1.); if(p.y<-.62) discard; float d=9.; vec2 cc; for(int i=0;i<5;i++){ float f=float(i); vec2 c=vec2(-1.5+f*.75+.2*sin(vS+f*2.),-.62+.12*sin(vS*1.7+f)); float r=.42+.36*(1.-abs(f-2.)*.42)+.10*sin(vS*2.3+f*4.); float k=length(p-c)-r; if(k<d){ d=k; cc=vec2(k,r);} } if(d>0.) discard; float g=fract(-d*6.5); vec3 c=(-d<.10)?uCloud[0]:(g<.42?uCloud[1]:uCloud[0]); if(-d>.44) c=uCloud[1]; gl_FragColor=vec4(fog(c,vD*.62),1.); }` });
    this.cl = new THREE.Mesh(g, m); this.cl.frustumCulled = false; this.cl.renderOrder = 5; this.scene.add(this.cl);
  }
  balloons() {
    const pr = [[0.02, -1.02], [0.24, -0.98], [0.3, -0.86], [0.62, -0.42], [0.9, 0.05], [0.98, 0.42], [0.86, 0.82], [0.52, 1.1], [0, 1.2]].map((q) => new THREE.Vector2(...q)); const a = new THREE.LatheGeometry(pr, 16).toNonIndexed().attributes.position, bk = new THREE.BoxGeometry(0.34, 0.26, 0.34).toNonIndexed().attributes.position, P = [], K = [];
    for (let i = 0; i < a.count; i++) { P.push(a.getX(i), a.getY(i), a.getZ(i)); K.push(0); } for (let i = 0; i < bk.count; i++) { P.push(bk.getX(i), bk.getY(i) - 1.5, bk.getZ(i)); K.push(1); } for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { P.push(x * 0.15, -1.38, z * 0.15, x * 0.19, -1.38, z * 0.15, x * 0.25, -0.9, z * 0.2); K.push(1, 1, 1); }
    const N = 7, g = new THREE.InstancedBufferGeometry(); weld(g, { position: new THREE.Float32BufferAttribute(P, 3), aK: new THREE.Float32BufferAttribute(K, 1) }); const S = new Float32Array(N * 4); for (let i = 0; i < N; i++) S.set([(i + 0.3 + Math.random() * 0.4) / N, i % 2 ? 0.1 : 0.9, Math.random(), Math.random()], i * 4); g.setAttribute('aS', new THREE.InstancedBufferAttribute(S, 4)); g.instanceCount = N;
    const m = this.mat({ side: THREE.DoubleSide,
      vertexShader: 'attribute vec4 aS; attribute float aK; uniform vec2 uOff; uniform float uTime; varying vec3 vP,vL; varying float vD,vK,vS; void main(){ float L=520.; float z=uOff.y+30.-mod(aS.x*L+uOff.y*.93,L); float sd=aS.y<.5?-1.:1.; float s=2.6+aS.w*1.9; vec3 p=position*s; float a=uTime*.12+aS.z*6.; p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz; p+=vec3(uOff.x+sd*(17.+aS.z*30.),9.+aS.w*9.+sin(uTime*.5+aS.z*9.)*1.1,z); vL=position; vP=p; vK=aK; vS=aS.w; vec4 q=viewMatrix*vec4(p,1.); vD=-q.z; gl_Position=projectionMatrix*q; }',
      fragmentShader: `${DOT}${FOG} varying vec3 vP,vL; varying float vD,vK,vS; uniform vec3 uRib[5],uPaper,uShade,uSunDir,uInk; void main(){ vec3 n=normalize(cross(dFdx(vP),dFdy(vP))); if(dot(n,cameraPosition-vP)<0.) n=-n; float l=dot(n,uSunDir); float a=floor((atan(vL.z,vL.x)/6.2832+.5)*16.); vec3 c; if(vK>.5) c=uInk; else { int o=int(mod(vS*5.,5.)); c=mod(a,2.)<1.?uRib[o]:uPaper; if(vL.y>.18&&vL.y<.52) c=uRib[int(mod(float(o)+2.,5.))]; if(vL.y>.29&&vL.y<.41) c=uPaper; c=mix(mix(c,uShade,.38),c,tone(l,.05,.7)); } gl_FragColor=vec4(fog(c,vD*.8),1.); }` });
    this.bo = new THREE.Mesh(g, m); this.bo.frustumCulled = false; this.scene.add(this.bo);
  }
  // rings to fly through and seeds to catch, for Sky Run
  gates() {
    const N = 10, t = new THREE.TorusGeometry(1, 0.13, 8, 40).toNonIndexed(), g = weld(new THREE.InstancedBufferGeometry(), { position: t.attributes.position }); this.gA = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); this.gB = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); g.setAttribute('aA', this.gA); g.setAttribute('aB', this.gB); g.instanceCount = N; this.gn = N;
    const m = this.mat({ side: THREE.DoubleSide, vertexShader: 'attribute vec4 aA,aB; uniform float uTime; varying float vR,vD,vS; varying vec3 vC; uniform vec3 uPitch[8]; void main(){ vec3 p=position*aA.w*(1.+aB.y*.5); float c=cos(aB.z),d=sin(aB.z); p.xz=mat2(c,-d,d,c)*p.xz; p+=aA.xyz; vR=length(position.xy); vS=aB.y; float k=clamp(aB.x,0.,1.)*7.; vC=mix(uPitch[int(floor(k))],uPitch[min(7,int(floor(k))+1)],fract(k)); vec4 q=viewMatrix*vec4(p,1.); vD=-q.z; gl_Position=projectionMatrix*q; if(aA.w<.01||aB.y>.98) gl_Position=vec4(9.); }',
      fragmentShader: `${DOT}${FOG} varying float vR,vD,vS; varying vec3 vC; uniform vec3 uPaper,uInk; void main(){ if(vS>0.&&dots()<vS*1.1) discard; vec3 c=vR<.915?uInk:vR<1.0?uPaper:vR<1.085?vC:uInk; gl_FragColor=vec4(c,1.); }` });
    this.gm = new THREE.Mesh(g, m); this.gm.frustumCulled = false; this.scene.add(this.gm);
    const M = 90, h = new THREE.InstancedBufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); this.eA = new THREE.InstancedBufferAttribute(new Float32Array(M * 4), 4); h.setAttribute('aA', this.eA); h.instanceCount = M; this.en = M;
    const e = this.mat({ side: THREE.DoubleSide, vertexShader: 'attribute vec4 aA; uniform float uTime; varying vec2 v; void main(){ vec4 q=viewMatrix*vec4(aA.xyz,1.); float s=cos(uTime*3.+aA.z*.4); q.xy+=position.xy*vec2(aA.w*(.35+.65*abs(s)),aA.w); v=position.xy; gl_Position=projectionMatrix*q; if(aA.w<.01) gl_Position=vec4(9.); }', fragmentShader: 'varying vec2 v; uniform vec3 uSun[4],uInk; void main(){ float r=length(v); if(r>1.) discard; gl_FragColor=vec4(r>.84?uInk:r>.58?uSun[1]:r>.36?uSun[2]:uSun[0],1.); }' });
    this.em = new THREE.Mesh(h, e); this.em.frustumCulled = false; this.scene.add(this.em);
  }
  setGate(i, x, y, z, r, c, gone = 0) { this.gA.array.set([x, y, z, r], i * 4); const e = (pathX(z - 1) - pathX(z + 1)) / 2; this.gB.array.set([c, gone, Math.atan(-e), 0], i * 4); this.gA.needsUpdate = this.gB.needsUpdate = true; }
  // a ring that grows from the bird and fades: something just went right
  wave(y = this.y, c = 0.5, big = 1) { (this.waves ||= []).push({ u: 0, y, c, big, i: 9 - ((this.wi = ((this.wi || 0) + 1) % 3)) }); if (this.waves.length > 3) this.waves.shift(); this.kick = Math.min(1, (this.kick || 0) + 0.35 * big); }
  // the bird turns once around itself
  spin(i = 0) { const f = this.flock[i]; if (!f.spun) f.spun = 1; }
  setSeed(i, x, y, z, r) { this.eA.array.set([x, y, z, r], i * 4); this.eA.needsUpdate = true; }
  noRun() { this.gA.array.fill(0); this.eA.array.fill(0); this.gA.needsUpdate = this.eA.needsUpdate = true; }
  ribbon() {
    const N = 260; this.rn = N; this.rp = Array.from({ length: N }, () => ({ x: 0, y: 0, z: 0, w: 0 }));
    const g = new THREE.BufferGeometry(); this.rpos = new Float32Array(N * 2 * 3); const uv = [], ix = [];
    for (let i = 0; i < N; i++) { uv.push(i / N, 0, i / N, 1); if (i < N - 1) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    g.setAttribute('position', new THREE.BufferAttribute(this.rpos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
    const m = this.mat({ side: THREE.DoubleSide, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec2 v; uniform vec3 uRib[5]; uniform float uN; void main(){ float n=clamp(uN,1.,5.); int i=int(clamp(floor(v.y*n),0.,4.)); gl_FragColor=vec4(uRib[i],1.); }' });
    this.rib = new THREE.Mesh(g, m); this.rib.frustumCulled = false; this.scene.add(this.rib);
  }
  bars() {
    // The tune, laid out in the air. One rounded bar per note: height is pitch, length is time.
    const N = 96; this.bn = N;
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 0, 1, 0, 1, 1, 0, 0, -1, 0, 1, 1, 0, 1, -1, 0], 3));
    this.bA = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); // z start, length, y, pitch colour 0..1
    this.bB = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); // filled 0..1, state glow, x, visible
    g.setAttribute('aA', this.bA); g.setAttribute('aB', this.bB); g.instanceCount = N;
    const m = this.mat({ side: THREE.DoubleSide, transparent: true, depthWrite: true,
      vertexShader: `attribute vec4 aA,aB; varying vec2 v; varying vec4 vB; varying float vL,vC; 
      void main(){ float H=.30*(1.+.30*aB.y); float pad=H*1.35; vec3 p=vec3(aB.z, aA.z+position.y*pad, aA.x-(position.x*(aA.y+2.*pad)-pad)); vL=aA.y; vC=aA.w; vB=aB; v=vec2(position.x*(aA.y+2.*pad)-pad,position.y*pad)/H; vL=aA.y/H; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); if(aB.w<.01) gl_Position=vec4(9.); }`,
      fragmentShader: `varying vec2 v; varying vec4 vB; varying float vL,vC; uniform vec3 uPitch[8],uPaper,uInk;
      void main(){ float r=1.; vec2 q=vec2(clamp(v.x,min(r,vL*.5),max(vL-r,vL*.5)),0.); float d=length(v-q)-r; if(d>.18) discard;
        float k=clamp(vC,0.,1.)*7.; vec3 c=mix(uPitch[int(floor(k))],uPitch[min(7,int(floor(k))+1)],fract(k));
        float fill=step(v.x,vB.x*vL+(vB.x>.995?9.:0.)); 
        vec3 o=d>-.16?uInk:(fill>.5?c:(abs(v.y)<.24?c:uPaper)); 
        if(fill>.5&&d<-.16&&v.y>.35&&v.y<.62) o=mix(c,uPaper,.55);
        gl_FragColor=vec4(o,1.); }` });
    this.barsMesh = new THREE.Mesh(g, m); this.barsMesh.frustumCulled = false; this.scene.add(this.barsMesh);
  }
  birds() {
    const N = 26; this.fn = N; const b = birdGeometry().attributes; const g = (this.fg = weld(new THREE.InstancedBufferGeometry(), { position: b.position, aC: b.aC, aW: b.aW, aK: b.aK }));
    const at = (n, k) => { const x = new THREE.InstancedBufferAttribute(new Float32Array(N * k), k); g.setAttribute(n, x); return x; };
    this.fA = at('aP', 4); // xyz, size
    this.fB = at('aF', 4); // flap phase, flap size, pitch tilt, roll
    this.fC = at('aCol', 4); // body colour, singing
    this.fD = at('aX', 4); // yaw, crest, tail, 0
    this.f1 = at('aP1', 3); this.f2 = at('aP2', 3); this.f3 = at('aP3', 3); g.instanceCount = N;
    const m = this.mat({ side: THREE.DoubleSide, uniforms: { uO: { value: new THREE.Vector2() } },
      vertexShader: `attribute float aC,aW,aK; attribute vec4 aP,aF,aCol,aX; attribute vec3 aP1,aP2,aP3; uniform vec2 uO; uniform vec3 uInk,uPaper,uRib[5]; varying vec3 vP,vC; varying float vK,vD;
      void main(){ vec3 p=position; float w=abs(aW), s=sign(aW);
        float a=aF.y*sin(aF.x)+.10; float a2=aF.y*.95*sin(aF.x-1.05)+.02;
        if(w>.001){ float in1=min(w,1.15), out1=max(0.,w-1.15); float x0=.16; float cu=out1*out1*.05*sin(aF.x-1.7)*aF.y;
          float X=x0+(in1-x0)*cos(a)+out1*cos(a+a2), Y=(in1-x0)*sin(a)+out1*sin(a+a2)+cu; p=vec3(s*X,p.y+Y,p.z+out1*.12*abs(a2)); }
        p.y+=-aF.y*.10*sin(aF.x);
        if(aK>1.5&&aK<2.5) p.y+=sin(aF.x*.5-p.z*2.2)*.10*max(0.,p.z-.9); // long tails wave
        float sz=aP.w*(1.+aCol.a*.10); if(aK>10.5){ if(abs(aK-aX.y)>.4) sz=0.; } else if(aK>.5&&abs(aK-aX.z)>.4) sz=0.;
        p*=sz;
        float c=cos(aF.w),d=sin(aF.w); p.xy=mat2(c,d,-d,c)*p.xy; c=cos(aF.z);d=sin(aF.z); p.yz=mat2(c,d,-d,c)*p.yz; c=cos(aX.x);d=sin(aX.x); p.xz=mat2(c,-d,d,c)*p.xz;
        p+=aP.xyz; vP=p; vK=aC; int k=int(aC+.5); vC=k==0?aCol.rgb:k==1?mix(aP1,uPaper,.35):k==2?aP1:k==3?aP2:k==4?aP3:k==5?uRib[1]:k==6?uInk:uPaper; if(k<5) vC=mix(vC,uPaper,aCol.a*.10);
        vec4 q=viewMatrix*vec4(p,1.); vD=-q.z; gl_Position=projectionMatrix*q; gl_Position.xy+=uO*gl_Position.w; gl_Position.z+=dot(abs(uO),vec2(1.))>0.?.0032*gl_Position.w:0.; if(aP.w<.01) gl_Position=vec4(9.); }`,
      fragmentShader: `${DOT}${FOG} varying vec3 vP,vC; varying float vK,vD; uniform vec3 uInk,uSunDir;
      void main(){ vec3 n=normalize(cross(dFdx(vP),dFdy(vP))); if(dot(n,cameraPosition-vP)<0.) n=-n; float l=dot(n,normalize(vec3(uSunDir.x,uSunDir.y+.5,uSunDir.z*.4))); vec3 c=vC;
        if(vK<5.5) c=mix(mix(c,uInk,.34),c,tone(l,.02,.75)); gl_FragColor=vec4(fog(c,vD*.8),1.); }` });
    this.edge = [[1, 0.4], [-1, -0.4], [-0.4, 1], [0.4, -1]].map((o) => { const e = this.mat({ side: THREE.DoubleSide, uniforms: { uO: { value: new THREE.Vector2() } }, vertexShader: m.vertexShader, fragmentShader: `${FOG} varying float vD; uniform vec3 uInk; void main(){ gl_FragColor=vec4(fog(uInk,vD*.6),1.); }` }); e.o = o; const q = new THREE.Mesh(g, e); q.frustumCulled = false; q.renderOrder = 1; this.scene.add(q); return e; });
    this.fl = new THREE.Mesh(g, m); this.fl.frustumCulled = false; this.scene.add(this.fl);
    this.flock = Array.from({ length: N }, (_, i) => ({ on: 0, x: 0, y: 0, z: 0, ph: i * 1.7, sing: 0, col: col('#fff'), size: 1, slot: i }));
    this.flock[0].on = 1; for (let i = 0; i < N; i++) this.setBird(i, BIRDS[i % BIRDS.length]);
  }
  sparks() {
    const N = 90; this.sn = N; this.si = 0; const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 1, 0, -0.35, 0, 0, 0.35, 0, 0, 0.35, 0, 0, -0.35, 0, 0, 0, -1, 0], 3));
    this.sA = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); this.sB = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4);
    g.setAttribute('aP', this.sA); g.setAttribute('aQ', this.sB); g.instanceCount = N;
    const m = this.mat({ side: THREE.DoubleSide, vertexShader: 'attribute vec4 aP,aQ; varying vec3 c; void main(){ c=aQ.rgb; vec4 q=viewMatrix*vec4(aP.xyz,1.); float a=aQ.a; vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy; q.xy+=p*aP.w; gl_Position=projectionMatrix*q; if(aP.w<.005) gl_Position=vec4(9.); }', fragmentShader: 'varying vec3 c; void main(){ gl_FragColor=vec4(c,1.); }' });
    this.sp = new THREE.Mesh(g, m); this.sp.frustumCulled = false; this.scene.add(this.sp); this.S = Array.from({ length: N }, () => ({ l: 0 }));
  }
  burst(n = 6, y = this.y, c) {
    for (let i = 0; i < n; i++) { const s = this.S[this.si++ % this.sn]; Object.assign(s, { l: 1, x: this.bx + (Math.random() - 0.5), y: y + (Math.random() - 0.5) * 0.8, z: this.z + (Math.random() - 0.3) * 2, vx: (Math.random() - 0.5) * 5, vy: 1 + Math.random() * 4, vz: 2 - Math.random() * 5, a: Math.random() * 6, s: 0.12 + Math.random() * 0.2, c: col(c || RIBBON[(Math.random() * 5) | 0]) }); }
  }
  setBird(i, q, size = i ? 0.8 : 0.95) { const f = this.flock[i], v = (h) => { const c = col(h); return [c.r, c.g, c.b]; }; f.sp = q; f.col = col(q.body); f.size = q.size * size; this.f1.array.set(v(q.p1), i * 3); this.f2.array.set(v(q.p2), i * 3); this.f3.array.set(v(q.p3), i * 3); this.f1.needsUpdate = this.f2.needsUpdate = this.f3.needsUpdate = true; }
  setRibbon(c) { c.forEach((h, i) => this.U.uRib.value[i].set(h)); }
  setWorld(k, now = false) {
    const w = typeof k === 'number' ? WORLDS[k] : WORLDS.find((x) => x.id === k); if (w === this.w && !now) return; const first = !this.w; this.w = w; const U = this.U;
    const go = this.goal = []; const add = (u, h) => go.push([u, col(h)]);
    w.sky.forEach((c, i) => add(U.uSky.value[i], c)); w.sun.forEach((c, i) => add(U.uSun.value[i], c)); w.strata.forEach((c, i) => add(U.uStrata.value[i], c)); w.water.forEach((c, i) => add(U.uWater.value[i], c)); w.tree.forEach((c, i) => add(U.uTree.value[i], c)); w.cloud.forEach((c, i) => add(U.uCloud.value[i], c)); w.flower.forEach((c, i) => add(U.uFlower.value[i], c)); add(U.uShade.value, w.shade); add(U.uFar.value, w.far); add(U.uInk.value, w.ink); add(U.uPaper.value, w.paper);
    this.num = [[U.uValley, w.valley], [U.uTall, w.tall], [U.uArch, w.arch], [U.uStars, w.stars]]; this.mix = first || now ? 1 : 0; if (this.mix) { go.forEach(([u, c]) => u.copy(c)); this.num.forEach(([u, v]) => (u.value = v)); }
  }
  yOf(m) { return (m - this.base) * STEP; }
  resize(W = innerWidth, H = innerHeight, pr) {
    this.W = W; this.H = H; this.r.setPixelRatio(pr || Math.min(devicePixelRatio || 1, this.maxPixel)); this.r.setSize(W, H, false);
    this.cam.aspect = W / H; this.U.uAspect.value = W / H; const p = this.r.getPixelRatio(); this.U.uDot.value = Math.max(3.4, Math.min(W, H) * p / 210); const th = Math.max(3.4, Math.min(W, H) / 210); this.edge?.forEach((e) => e.uniforms.uO.value.set((e.o[0] * th) / W, (e.o[1] * th) / H)); if (this.grain) this.grain.uniforms.uK.value = Math.max(1, p * 0.9);
  }
  // bars: [{z, len, y, c}] ; fill/glow are set while playing
  setBars(list) { this.barList = list; const a = this.bA.array, b = this.bB.array; b.fill(0); list.slice(0, this.bn).forEach((n, i) => { a.set([n.z, n.len, n.y, n.c], i * 4); b.set([n.fill || 0, 0, pathX(n.z - n.len / 2) - 0.75, n.hide ? 0 : 1], i * 4); }); this.bA.needsUpdate = this.bB.needsUpdate = true; }
  bar(i, fill, glow = 0) { const b = this.bB.array; if (i >= this.bn) return; b[i * 4] = fill; b[i * 4 + 1] = glow; b[i * 4 + 3] = 1; this.bB.needsUpdate = true; }
  hideBar(i) { this.bB.array[i * 4 + 3] = 0; this.bB.needsUpdate = true; }
  step(dt, s = {}) {
    dt = Math.min(dt, 0.05); this.time += dt; const U = this.U;
    this.level += ((s.level ?? 0) - this.level) * Math.min(1, dt * 12); U.uTime.value = this.time; U.uLevel.value = this.level;
    this.z -= this.speed * dt;
    if (this.mix < 1) { this.mix = Math.min(1, this.mix + dt / 1.6); const k = 1 - Math.exp(-dt * 4.5); this.goal.forEach(([u, c]) => (this.mix >= 1 ? u.copy(c) : u.lerp(c, k))); this.num.forEach(([u, v]) => (u.value = this.mix >= 1 ? v : u.value + (v - u.value) * k)); }
    U.uRays.value += ((s.rays ?? this.rays ?? 0) - U.uRays.value) * Math.min(1, dt * 1.8); this.stripes = s.stripes ?? this.stripes ?? 5; U.uN.value = this.stripes;
    { let i = this.slot(this.z - 175) * 4; for (let k = 0; k < 4; k++) { this.bl[i] = -99; i = (i + 4) % (256 * 4); } if ((this.blc = (this.blc || 0) + 1) % 8 === 0) this.blT.needsUpdate = true; }
    if (s.y !== undefined) this.ty = s.y;
    this.sq = (this.sq ?? 9) + ((s.stiff ?? 9) - (this.sq ?? 9)) * Math.min(1, dt * 6); glide(this, 'y', 'vy', this.ty, this.sq * 1.5, dt); // the bird has weight
    const x = pathX(this.z), tx = (pathX(this.z - 1) - pathX(this.z + 1)) / 2; this.bx = x;
    U.uOff.value.set(x, this.z); U.uBird.value.set(x, this.z, this.y, 0.86);
    // birds
    const A = this.fA.array, B = this.fB.array, C = this.fC.array, D = this.fD.array, yaw = Math.atan(-tx), lean = Math.sin(this.cur.yaw * (this.cam.aspect < 1 ? 0.5 : 1)) * 0.6; // birds lean so you see their striped backs
    this.flock.forEach((f, i) => {
      if (i === 0) { f.x = x; f.y = this.y; f.z = this.z; f.vy = this.vy; }
      else if (f.on > 0) {
        const row = Math.ceil(i / 2), sd = i % 2 ? 1 : -1, show = this.show || 0;
        const az = 3.2 + i * 1.15 + (i % 3) * 0.7, ax = -5.2 - (i % 4) * 2.1, bz = row * 1.55 + (sd > 0 ? 0.4 : 0), bx = sd * (1.5 + row * 1.5);
        const q8 = SHOW[i], nr = this.cam.aspect < 1 ? 0.62 : 1; const bx2 = q8 ? q8[0] * nr : bx, bz2 = q8 ? q8[2] : bz;
        const zz = this.z + (f.dz ?? az + (bz2 - az) * show), gx = pathX(zz) + (f.dx ?? ax + (bx2 - ax) * show);
        const gy = (f.hy ?? this.y * 0.6 + (1 - show) * (1.6 + (i % 3) * 1.1)) + show * (SHOW[i] ? SHOW[i][1] : 0.25 * row) + Math.sin(this.time * 0.9 + i * 2.1) * 0.35;
        if (f.fresh) { f.x = gx + sd * 16; f.y = gy + 7; f.z = zz + 10; f.fresh = 0; f.vx = f.vy = 0; }
        glide(f, 'x', 'vx', gx, 4.4, dt); glide(f, 'y', 'vy', gy, f.hy === undefined || show ? 4.4 : 11, dt); f.z += (zz - f.z) * (1 - Math.exp(-3 * dt)) - this.speed * dt * Math.exp(-3 * dt);
      }
      const up = (f.up = (f.up || 0) + (Math.max(-1, Math.min(1, (f.vy || 0) / 7)) - (f.up || 0)) * Math.min(1, dt * 9)); const rate = 5.2 + 5 * Math.max(0, up) + f.sing * 2.5; f.ph += dt * rate;
      f.sing += ((f.want || 0) - f.sing) * Math.min(1, dt * 9);
      const e = Math.min(1, f.on);
      A.set([f.x, f.y, f.z, f.size * e], i * 4); B.set([f.ph, 0.28 + 0.38 * Math.max(0, up) + f.sing * 0.14, 0.17 + up * 0.5, -tx * 0.9 - lean + (f.spun ? ((f.spun = f.spun - dt * 1.35) <= 0 ? (f.spun = 0) : 6.2832 * (1 - (1 - f.spun) * (1 - f.spun) * (1 + 2 * f.spun)) * (i % 2 ? -1 : 1)) : 0) + (i === 0 && this.hit > 0 ? Math.sin(this.hit * 6.283) * 0.9 : 0)], i * 4); C.set([f.col.r, f.col.g, f.col.b, f.sing], i * 4); D.set([yaw + (f.turn || 0), f.sp.crest, f.sp.tail, 0], i * 4);
    });
    let top = 1; for (let i = 1; i < this.fn; i++) if (this.flock[i].on > 0) top = i + 1; this.fg.instanceCount = top;
    this.fA.needsUpdate = this.fB.needsUpdate = this.fC.needsUpdate = this.fD.needsUpdate = true;
    for (const q of (this.waves ||= [])) { q.u += dt * 1.9; const e = 1 - (1 - Math.min(1, q.u)) ** 3; this.setGate(q.i, x, q.y, this.z - 0.4, (0.5 + 3.6 * e) * q.big, q.c, Math.min(1, q.u)); } while (this.waves.length && this.waves[0].u >= 1) { const q = this.waves.shift(); if (!this.waves.some((o) => o.i === q.i)) this.setGate(q.i, 0, 0, 0, 0, 0, 1); }
    // ribbon
    this.acc = (this.acc || 0) + dt; const w = s.ribbon ?? Math.min(1, this.level * 1.5);
    this.rw = (this.rw || 0) + (w - (this.rw || 0)) * Math.min(1, dt * 14);
    this.wide = (this.wide ?? 1) + (0.3 + 0.14 * this.stripes - (this.wide ?? 1)) * Math.min(1, dt * 5);
    const head = { x, y: this.y + 0.02, z: this.z + 0.85, w: this.rw };
    { const o = this.lastHead || head, H = 1 / 60; let n = 0; while (this.acc > H && n++ < 6) { this.acc -= H; const u = Math.max(0, Math.min(1, 1 - this.acc / Math.max(dt, 1e-3))), p = this.rp.pop(); p.x = o.x + (head.x - o.x) * u; p.y = o.y + (head.y - o.y) * u; p.z = o.z + (head.z - o.z) * u; p.w = o.w + (head.w - o.w) * u; this.rp.splice(1, 0, p); } if (n > 6) this.acc = 0; this.rp[0] = this.lastHead = head; } const part = this.acc * 60; // points at even times, whatever the speed of the pictures
    for (let i = 0; i < this.rn; i++) { const p = this.rp[i], u = Math.min(1, (i ? i - 1 + part : 0) / this.rn / (this.tail ?? 1)), h = 0.44 * this.wide * p.w * Math.min(1, 0.3 + i / 10) * Math.pow(1 - u, 0.45), wv = Math.sin(p.z * 0.55 + this.time * 2.4) * 0.16 * Math.min(1, i / 20); this.rpos.set([p.x + wv, p.y - h + wv * 0.4, p.z, p.x + wv, p.y + h + wv * 0.4, p.z], i * 6); }
    this.rib.geometry.attributes.position.needsUpdate = true;
    // sparks
    const sa = this.sA.array, sb = this.sB.array;
    this.S.forEach((q, i) => { if (q.l > 0) { q.l -= dt * 1.3; q.x += q.vx * dt; q.y += q.vy * dt; q.z += (q.vz - this.speed * 0.6) * dt; q.vy -= 5 * dt; q.a += dt * 5; sa.set([q.x, q.y, q.z, Math.max(0, q.s * Math.min(1, q.l * 2))], i * 4); sb.set([q.c.r, q.c.g, q.c.b, q.a], i * 4); } else sa[i * 4 + 3] = 0; });
    this.sA.needsUpdate = this.sB.needsUpdate = true;
    // camera
    const c = this.cur, t = this.shot, cq = 1 - Math.exp(-(t.ease ?? 2.2) * dt); this.cv ||= {}; for (const n of ['yaw', 'back', 'up', 'ahead', 'fov', 'lift']) { const q = { a: c[n], v: this.cv[n] }; glide(q, 'a', 'v', t[n], (t.ease ?? 2.2) * 1.8, dt); c[n] = q.a; this.cv[n] = q.v; }
    this.cy ??= this.y; glide(this, 'cy', 'cyv', s.eye ?? this.y * 0.55 + (s.mid ?? 0) * 0.45, 4.6, dt);
    const port = this.cam.aspect < 1, bk = c.back * (port ? 1.18 : 1), yw = c.yaw * (port ? 0.5 : 1);
    const lz = this.z - c.ahead * (port ? 0.95 : 1), lx = pathX(this.z - c.ahead) + (port ? 0.5 : 0);
    this.U.uNear.value = bk + (port ? 13 : 12); this.U.uCam.value.copy(this.cam.position); this.U.uSunXZ.value.set(this.sx ?? -0.52, -1);
    this.cam.position.set(lx + Math.sin(yw + yaw * 0.6) * bk, this.cy + c.up, lz + Math.cos(yw + yaw * 0.6) * bk);
    if (this.hit > 0) { this.hit = Math.max(0, this.hit - dt * 2.2); const h = this.hit * this.hit * 0.5; this.cam.position.x += Math.sin(this.time * 61) * h; this.cam.position.y += Math.sin(this.time * 47) * h; }
    this.kick = Math.max(0, (this.kick || 0) - dt * 2.4); this.cam.fov = c.fov * (port ? 1.12 : 1) - 2.6 * this.kick * this.kick; const pb = (this.pb = (this.pb ?? this.pad ?? 0) + ((this.pad ?? 0) - (this.pb ?? this.pad ?? 0)) * (1 - Math.exp(-3 * dt))), sd = (this.sd = (this.sd ?? this.side ?? 0) + ((this.side || 0) - (this.sd ?? this.side ?? 0)) * (1 - Math.exp(-3 * dt)));
    this.cam.setViewOffset(this.W, this.H, -sd / 2, pb * this.H * 0.5, this.W, this.H); this.cam.updateProjectionMatrix(); this.cam.lookAt(lx, this.cy + c.lift, lz); this.cam.updateMatrixWorld();
    // put the sun and the horizon where the camera would see them
    const v = new THREE.Vector3(this.cam.position.x + (this.sx = (this.sx ?? t.sun ?? -0.52) + ((t.sun ?? -0.52) - (this.sx ?? t.sun ?? -0.52)) * cq) * 800 , this.cam.position.y + (this.sy = (this.sy ?? t.sunUp ?? 96) + ((t.sunUp ?? 96) - (this.sy ?? t.sunUp ?? 96)) * cq), this.cam.position.z - 800).project(this.cam);
    U.uSunAt.value.set(v.x * 0.5 + 0.5, v.y * 0.5 + 0.5);
    const f = new THREE.Vector3(); this.cam.getWorldDirection(f); f.y = 0; f.normalize(); const hv = new THREE.Vector3(this.cam.position.x + f.x * 800, this.cam.position.y - 20, this.cam.position.z + f.z * 800).project(this.cam); U.uHor.value = hv.y * 0.5 + 0.5;
  }
  render() { this.r.render(this.scene, this.cam); }
  // build every shader before the first flight, so nothing stops for a moment the first time it appears
  async warm() { try { this.noRun(); await this.r.compileAsync(this.scene, this.cam); } catch {} }
  // keep the picture smooth: when frames take too long draw fewer dots, and when there is room again draw more
  pace(ms) {
    if (ms > 120) return; this.av = (this.av ?? 16) + (ms - (this.av ?? 16)) * 0.06; this.since = (this.since || 0) + ms;
    const p = this.r.getPixelRatio(), top = Math.min(devicePixelRatio || 1, this.maxPixel), low = Math.min(top, 0.8);
    if (this.av > 21 && this.since > 700 && p > low) { this.ups = 0; this.since = 0; this.av = 17; this.maxed = p; this.resize(this.W, this.H, Math.max(low, p * 0.84)); }
    else if (this.av < 17.2 && this.since > 9000 && p < top && (this.tries || 0) < 2) { this.tries = (this.tries || 0) + 1; this.since = 0; this.resize(this.W, this.H, Math.min(top, p * 1.12)); }
  }
  // where a point in the world is on the screen, for labels
  at(x, y, z) { const v = new THREE.Vector3(x, y, z).project(this.cam); return [(v.x * 0.5 + 0.5) * this.W, (0.5 - v.y * 0.5) * this.H]; }
}
export { STEP, col };
// a move with weight: it speeds up and slows down instead of starting at full speed. w is how quick, o[v] keeps the speed between pictures
export function glide(o, k, v, to, w, dt) { const x = o[k] - to, e = Math.exp(-w * dt), q = ((o[v] || 0) + w * x) * dt; o[v] = ((o[v] || 0) - w * q) * e; o[k] = to + (x + q) * e; }
