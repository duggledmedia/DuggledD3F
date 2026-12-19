import * as THREE from 'three';
import { createDuggledMarkGeometry } from './duggled-mark';

type State = { index: number; x: number; y: number; visible: boolean; paused: boolean; reduced: boolean; direction: number };

// Studio lights reflected by the bevels. The broad face gets a softer finish than the chassis.
const vertexShader = `
varying vec3 vNormal;
varying vec3 vView;
varying vec3 vPoint;
void main(){
  vec4 view = modelViewMatrix * vec4(position,1.);
  vNormal = normalize(normalMatrix * normal);
  vView = -view.xyz;
  vPoint = position;
  gl_Position = projectionMatrix * view;
}`;
const fragmentShader = `
varying vec3 vNormal;
varying vec3 vView;
varying vec3 vPoint;
uniform vec3 pigment;
uniform float metal;
uniform float strip;
float boxLight(vec3 r,vec3 direction,float power){
  return pow(max(0.,dot(r,normalize(direction))),power);
}
void main(){
  vec3 n = normalize(vNormal);
  vec3 eye = normalize(vView);
  vec3 refl = reflect(-eye,n);
  float key = max(0.,dot(n,normalize(vec3(-.42,.86,.78))));
  float height = clamp(.5 + vPoint.y*.26 - vPoint.x*.10,0.,1.);
  float rim = pow(1.-max(dot(n,eye),0.),3.);
  float face = smoothstep(.24,.29,vPoint.z);
  float shine = boxLight(refl,vec3(-.9,.62,.6),9.)*.55
              + boxLight(refl,vec3(.68,.7,-.4),18.)*1.3
              + boxLight(refl,vec3(1.,-.8,.1),25.)*.7;
  float band = smoothstep(.18,.22,refl.y+.32*refl.x) * (1.-smoothstep(.24,.63,refl.y+.32*refl.x));
  vec3 color = pigment * (.23 + key*.53 + height*.28 + face*.14);
  color += (shine + band*.25) * mix(vec3(1.,.78,.57),vec3(.85,.88,.96),metal) * mix(.84,.18,face);
  color += vec3(1.,.36,.09)*(rim*.46 + boxLight(refl,vec3(-.4,-1.,-.4),7.)*.38);
  color += vec3(1.,.38,.08)*strip*(.64+key*.26);
  float grain = fract(sin(dot(floor(vPoint.xy*530.),vec2(12.9898,78.233)))*43758.5453);
  color += (grain-.5)*.017;
  gl_FragColor = vec4(color,1.);
}`;

// Each stage exposes a different angle and material of the same extruded brand mark.
const poses = [
  [-.17, -.44, -.09, 1.00,.335,.085],
  [ .16,  .42,  .075, .88,.89,.86],
  [-.21, -.32,  .19, 1.00,.43,.12],
  [ .20,  .53, -.12, .63,.68,.71],
  [-.11, -.48,  .045, 1.00,.32,.07],
];

export function mountSculpture(host: HTMLElement, state: State) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2',{ alpha:true, antialias:true, powerPreference:'low-power' });
  if (!context) return () => {};
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias:true });
  renderer.setClearColor(0,0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(31, 1, .1, 30);
  camera.position.z = 8.5;
  const group = new THREE.Group();
  scene.add(group);
  const geometry = createDuggledMarkGeometry(host.clientWidth < 450);
  const layers = [
    { z: -.46, depth: .42, tone: [.27,.26,.255], metal: 1, strip: 0 },
    { z: -.29, depth: .095, tone: [.78,.22,.04], metal: 0, strip: .62 },
    { z: -.13, depth: .45, tone: [.13,.13,.125], metal: 1, strip: 0 },
    { z: .04, depth: .075, tone: [1,.36,.07], metal: 0, strip: .92 },
    { z: .25, depth: .62, tone: poses[0].slice(3), metal: 0, strip: 0 },
  ];
  const meshes = layers.map(({z,depth,tone,metal,strip}) => {
    const material = new THREE.ShaderMaterial({
      vertexShader, fragmentShader,
      uniforms: { pigment: {value: new THREE.Vector3(...tone)}, metal:{value:metal}, strip:{value:strip} },
    });
    const mesh = new THREE.Mesh(geometry,material);
    mesh.scale.z = depth;
    mesh.position.z = z;
    group.add(mesh);
    return mesh;
  });
  const front = meshes[meshes.length-1].material.uniforms;
  let last = 0, elapsed = 0, frame = 0, tween = 1, px = 0, py = 0;
  let current = state.index, previous = current, dirty = true, lost = false;
  const resize = new ResizeObserver(() => {
    const side = Math.min(1200, Math.ceil(host.clientWidth * Math.min(devicePixelRatio,1.75)));
    if (side > 0) renderer.setSize(side,side,false);
    dirty = true;
  });
  resize.observe(host);
  const onLost = () => { lost = true; delete host.dataset.ready; };
  const onRestore = () => { lost = false; dirty = true; };
  canvas.addEventListener('webglcontextlost',onLost);
  canvas.addEventListener('webglcontextrestored',onRestore);
  host.appendChild(canvas);

  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    if (lost || !state.visible || now - last < 1000 / (host.clientWidth < 440 ? 31 : 56)) return;
    const dt = Math.min(.07,(now-last)/1000);
    last = now;
    if (current !== state.index) {
      previous = current;
      current = state.index;
      tween = state.reduced ? 1 : 0;
      dirty = true;
    }
    const resting = state.paused || state.reduced;
    if (!resting) elapsed += dt;
    if (resting && !dirty && tween >= 1 &&
        (state.reduced || Math.abs(state.x-px)+Math.abs(state.y-py) < .001)) return;
    dirty = false;
    px = state.reduced ? 0 : THREE.MathUtils.damp(px,state.x,9,dt);
    py = state.reduced ? 0 : THREE.MathUtils.damp(py,state.y,9,dt);
    tween = Math.min(1,tween + dt/1.15);
    const t = tween*tween*(3-2*tween);
    const bloom = Math.sin(t*Math.PI);
    const v = (i:number) => THREE.MathUtils.lerp(poses[previous][i],poses[current][i],t);
    const clock = state.reduced ? 0 : elapsed;
    group.rotation.set(
      v(0) + Math.sin(clock*.73)*.07 + py*.35,
      v(1) + Math.sin(clock*.6)*.125 + px*.48 + bloom*state.direction*1.18,
      v(2) + Math.sin(clock*.5)*.035 - bloom*.16
    );
    group.position.y = Math.sin(clock*1.08)*.065;
    group.scale.setScalar(1-bloom*.23);
    meshes.forEach((mesh,i) => { mesh.position.z = layers[i].z * (1+bloom*2.15); });
    front.pigment.value.set(v(3),v(4),v(5));
    front.metal.value = 1 - Math.min(1,(v(3)-v(5))*1.35);
    renderer.render(scene,camera);
    if (host.dataset.ready !== 'true') host.dataset.ready = 'true';
  }
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    canvas.removeEventListener('webglcontextlost',onLost);
    canvas.removeEventListener('webglcontextrestored',onRestore);
    geometry.dispose();
    meshes.forEach(mesh => mesh.material.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
    delete host.dataset.ready;
  };
}
