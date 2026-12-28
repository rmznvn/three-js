import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Original embedded glTF fixture: a nested product made of scaled box meshes.
// A real .glb can be substituted with GLTFLoader.loadAsync(url).
export async function importProduct(i = 0, fail = false) {
  if (fail) throw new Error('Simulated asset load failure');
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const arrays = [geometry.attributes.position.array, geometry.attributes.normal.array, geometry.index.array];
  let length = 0;
  const bufferViews = arrays.map((array, i) => {
    const view = { buffer: 0, byteOffset: length, byteLength: array.byteLength, target: i === 2 ? 34963 : 34962 };
    length += array.byteLength;
    return view;
  });
  const bytes = new Uint8Array(length);
  arrays.forEach((arr, i) => bytes.set(new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength), bufferViews[i].byteOffset));
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  geometry.dispose();
  const palette = [[.12,.52,.78,1],[.78,.36,.13,1],[.26,.66,.45,1],[.55,.32,.75,1],[.7,.6,.18,1],[.36,.63,.68,1]];
  const scales = [.3,4,9,1.5,2.5,.8];
  const w = 1 + (i%3)*.48, height = 1.1 + (i%4)*.28, depth = .9+(i%2)*.55;
  const json = {
    asset:{version:'2.0',generator:'Original Three.js Learning Lab fixture'},
    scene:0, scenes:[{nodes:[0]}],
    nodes:[
      {name:'Imported product root',translation:[2+i*.4,1.3,-1],scale:Array(3).fill(scales[i%6]),children:[1,2]},
      {name:'Body',mesh:0,translation:[0,height/2,0],scale:[w,height,depth]},
      {name:'Top detail',mesh:1,translation:[0,height+.18,0],scale:[w*.55,.36,depth*.65]}
    ],
    meshes:[0,1].map(material=>({primitives:[{attributes:{POSITION:0,NORMAL:1},indices:2,material}]})),
    materials:[{name:'Body finish',pbrMetallicRoughness:{baseColorFactor:palette[i%6],metallicFactor:.12,roughnessFactor:.52}},
      {name:'Trim',pbrMetallicRoughness:{baseColorFactor:[.82,.85,.88,1],metallicFactor:.2,roughnessFactor:.38}}],
    accessors:[
      {bufferView:0,componentType:5126,count:arrays[0].length/3,type:'VEC3',min:[-.5,-.5,-.5],max:[.5,.5,.5]},
      {bufferView:1,componentType:5126,count:arrays[1].length/3,type:'VEC3'},
      {bufferView:2,componentType:5123,count:arrays[2].length,type:'SCALAR'}
    ],
    bufferViews,buffers:[{byteLength:length,uri:'data:application/octet-stream;base64,'+btoa(binary)}]
  };
  return (await new GLTFLoader().parseAsync(JSON.stringify(json),'')).scene;
}

export const bounds = obj => {
  obj.updateWorldMatrix(true,true);
  return new THREE.Box3().setFromObject(obj);
};
export function normalizeModel(model,target=3) {
  const root=new THREE.Group(), pivot=new THREE.Group();
  root.add(pivot); pivot.add(model);
  const box=bounds(root), size=box.getSize(new THREE.Vector3()), center=box.getCenter(new THREE.Vector3());
  const max=Math.max(size.x,size.y,size.z);
  if (box.isEmpty() || !Number.isFinite(max) || max<=0 || !(target>0)) throw new Error('Invalid model bounds or target');
  pivot.position.set(-center.x,-box.min.y,-center.z);
  root.scale.setScalar(target/max);
  root.updateMatrixWorld(true);
  return root;
}
export function fitCamera(object,camera,controls,margin=1.15) {
  const sphere=bounds(object).getBoundingSphere(new THREE.Sphere());
  if (sphere.radius<=0) return;
  const v=THREE.MathUtils.degToRad(camera.fov);
  const h=2*Math.atan(camera.aspect*Math.tan(v/2));
  const distance=margin*sphere.radius/Math.sin(Math.min(v,h)/2);
  const direction=camera.position.clone().sub(controls.target);
  if(direction.lengthSq()<1e-8) direction.set(1,.65,1);
  direction.normalize();
  controls.target.copy(sphere.center);
  camera.position.copy(sphere.center).addScaledVector(direction,distance);
  camera.near=Math.max(.001,(distance-sphere.radius)*.2);
  camera.far=Math.max(100,distance+sphere.radius*4);
  camera.updateProjectionMatrix();controls.update();
}
export function refitOnResize(camera,controls,getObject) {
  let last=camera.aspect;
  return () => {if(camera.aspect!==last){last=camera.aspect;const object=getObject();if(object)fitCamera(object,camera,controls);}};
}
export function independentClone(source) {
  const copy=source.clone(true);
  copy.traverse(obj=>{if(obj.isMesh)obj.material=Array.isArray(obj.material)?obj.material.map(m=>m.clone()):obj.material.clone();});
  return copy;
}
export function floor(scene,size=20) {
  const grid=new THREE.GridHelper(size,Math.max(10,Math.round(size)),0x66829a,0x344c61);
  grid.position.y=-.012;scene.add(grid);
}
export function pedestal(width,depth,height=.35,color=0x34475e) {
  const p=new THREE.Mesh(new THREE.BoxGeometry(width,height,depth),new THREE.MeshStandardMaterial({color}));
  p.position.y=height/2;return p;
}
export function panel(renderer) {
  const element=document.createElement('div');
  Object.assign(element.style,{position:'absolute',left:'10px',top:'10px',background:'#172434e8',color:'#e6eef8',padding:'10px',borderRadius:'8px',display:'flex',flexWrap:'wrap',gap:'8px',maxWidth:'calc(100% - 20px)',boxSizing:'border-box',font:'13px system-ui',alignItems:'center'});
  renderer.domElement.parentElement.append(element);
  const label=text=>{const e=document.createElement('span');e.textContent=text;element.append(e);return e;};
  const button=(text,fn)=>{const e=document.createElement('button');e.type='button';e.textContent=text;e.addEventListener('click',fn);element.append(e);return e;};
  return {element,label,button};
}
