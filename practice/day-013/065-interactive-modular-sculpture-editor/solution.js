// Interactive modular sculpture editor — reconstructed reference implementation.
// See README.md and handbook chapter 14 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Combine ray hits with world-grid snapping, maintain a cell map.
  scene.add(new T.GridHelper(10,10));const p=groundPointer(ctx),cells=new Map(),objs=[];const pick=picker(ctx,objs);renderer.domElement.addEventListener('click',e=>{if(e.shiftKey){const h=pick.hit();if(h){let m=h.object;scene.remove(m);objs.splice(objs.indexOf(m),1);cells.delete(m.userData.key);m.geometry.dispose();m.material.dispose();}return;}if(!p.active)return;let x=Math.round(p.point.x),z=Math.round(p.point.z),key=x+','+z;if(cells.has(key))return;let m=cube(T,scene,.9);m.position.set(x,.45,z);m.userData.key=key;cells.set(key,m);objs.push(m);});
}
