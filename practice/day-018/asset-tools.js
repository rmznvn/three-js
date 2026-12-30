import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { bounds, fitCamera, floor, panel } from '../day-016/model-tools.js';

export { bounds, fitCamera, floor, panel };

// A beveled rectangular solid, centered in local XY and Z.
function roundedBox(w,h,d,b=.04) {
  const shape=new THREE.Shape();
  const x=w/2-b,y=h/2-b;
  shape.moveTo(-x,-y);
  shape.lineTo(x,-y);shape.lineTo(x,y);shape.lineTo(-x,y);shape.closePath();
  const g=new THREE.ExtrudeGeometry(shape,{depth:Math.max(.001,d-2*b),bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,steps:1});
  g.center();
  // ExtrudeGeometry defines face/edge groups; one material, one primitive for instancing.
  g.clearGroups();
  return g;
}
function solid(name,w,h,d,color,b=.04){
  const mesh=new THREE.Mesh(roundedBox(w,h,d,b),new THREE.MeshStandardMaterial({color,roughness:.48,metalness:.1}));
  mesh.name=name;return mesh;
}
function fixture(kind){
  switch(kind){
    case 'pedestal':{
      const m=solid('Pedestal',3,3,.6,0x8999a9,.12);
      m.geometry.rotateX(-Math.PI/2);
      m.position.y=.3;return m;
    }
    case 'screen': return solid('Screen',.2,3,.3,0xba8d62,.02);
    case 'assembly':{
      const base=new THREE.Group();base.name='Base';
      const plinth=solid('Plinth',2,.35,1.3,0x7489a1);plinth.position.y=.175;base.add(plinth);
      const shoulder=new THREE.Group();shoulder.name='Shoulder';shoulder.position.y=.35;base.add(shoulder);
      const lower=solid('Lower arm',.30,1.7,.3,0x84b7c8);lower.position.y=.85;shoulder.add(lower);
      const elbow=new THREE.Group();elbow.name='Elbow';elbow.position.y=1.7;shoulder.add(elbow);
      const upper=solid('Upper arm',.30,1.4,.3,0x84b7c8);upper.position.y=.70;elbow.add(upper);
      const head=solid('LampHead',.85,.45,.66,0xe7a758);head.position.y=1.4;elbow.add(head);
      return base;
    }
    case 'panel':{
      const root=new THREE.Group();root.name='Panel';
      const body=solid('Panel body',.8,2.4,.22,0xc9a478);body.position.y=1.2;root.add(body);
      // The marker is on the +Z side, making the face direction visible.
      const marker=solid('Front trim',.16,1.8,.08,0x529cb1,.02);marker.position.set(.19,1.2,.14);root.add(marker);
      return root;
    }
    case 'facade':return solid('Facade tile',.8,.8,.24,0x769db4,.06);
    default:throw new Error('Unknown fixture: '+kind);
  }
}

// Supply a GLB URL for your real Blender model; the hosted examples instead
// serialize original local fixtures to binary glTF and load them back in memory.
export async function loadAsset(kind,url){
  const loader=new GLTFLoader();
  if(url)return (await loader.loadAsync(url)).scene;
  const object=fixture(kind);
  const buffer=await new GLTFExporter().parseAsync(object,{binary:true});
  object.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose();}});
  return (await loader.parseAsync(buffer,'')).scene;
}

export function slider(ui,label,min,max,step,value,change){
  const row=document.createElement('label');
  row.style.cssText='display:flex;align-items:center;gap:6px;flex-wrap:wrap';
  const name=document.createElement('span');name.textContent=label;
  const input=document.createElement('input');input.type='range';
  Object.assign(input,{min,max,step,value});input.setAttribute('aria-label',label);
  const output=document.createElement('output');output.textContent=String(value);
  input.addEventListener('input',()=>{output.textContent=input.value;change(Number(input.value));});
  row.append(name,input,output);ui.element.append(row);
  return input;
}
