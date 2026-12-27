// Interactive collision-aware layout — reconstructed reference implementation.
// See README.md and handbook chapter 15 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Compare proposed Box3 to obstacle boxes before committing the position.
  const obs=[[-2,0],[1,1],[3,-2]].map(([x,z])=>{const m=cube(T,scene,1.4,0xd8aa65);m.position.set(x,.7,z);return new T.Box3().setFromObject(m);}),p=groundPointer(ctx),m=cube(T,scene,1);return()=>{if(!p.active)return;let target=new T.Vector3(p.point.x,.5,p.point.z),b=new T.Box3().setFromCenterAndSize(target,new T.Vector3(1,1,1)),blocked=obs.some(o=>o.intersectsBox(b));m.material.color.set(blocked?0xed7562:0x69a8e5);if(!blocked)m.position.copy(target);};
}
