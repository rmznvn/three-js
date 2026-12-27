import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const modules = import.meta.glob('../practice/day-*/*/solution.js');
const paths = Object.keys(modules).sort();
const select = document.querySelector('#exercise');
const status = document.querySelector('#status');
const stage = document.querySelector('#stage');
const params = new URLSearchParams(location.search);
for (const path of paths) {
  const option = document.createElement('option');
  option.value = path.split('/').at(-2);
  option.textContent = option.value.replaceAll('-', ' ');
  select.append(option);
}
const path = paths.find(p=>p.split('/').at(-2)===params.get('exercise')) || paths[0];
if (!path) throw new Error('No compatible solutions found.');
select.value=path.split('/').at(-2);
select.addEventListener('change',()=>{ location.search=new URLSearchParams({exercise:select.value}).toString(); });

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x131a24);
const camera=new THREE.PerspectiveCamera(50,1,.1,100);
camera.position.set(9,8,12);
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2)); stage.append(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement); controls.enableDamping=true;
scene.add(new THREE.AmbientLight(0xffffff,1.2));
const light=new THREE.DirectionalLight(0xffffff,2.6); light.position.set(4,7,5); scene.add(light);
function resize(){const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);}
new ResizeObserver(resize).observe(stage);resize();
async function startViewer() {
try {
  const {default:build}=await modules[path]();
  const update=await build({THREE,scene,camera,renderer,controls});
  status.textContent='Drag to orbit · Scroll to zoom';
  const start=performance.now();let last=start;
  renderer.setAnimationLoop(()=>{const now=performance.now();update?.((now-start)/1000,(now-last)/1000);last=now;controls.update();renderer.render(scene,camera);});
} catch (error) { status.textContent=error.message; console.error(error); }

}
startViewer();
