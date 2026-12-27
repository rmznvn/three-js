// Physics-driven magnetic attraction — reconstructed reference implementation.
// See README.md and handbook chapter 16 for requirements and mathematics.
import * as CANNON from 'cannon-es';
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker,physics } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use normalized direction times min(Fmax,k/(d²+ε²)); apply every physics substep.
  const sim=physics(ctx),pointer=groundPointer(ctx),p=panel('Magnet'),k=slider(p,'Strength',1,50,15,1);let sign=1;button(p,'Toggle attract / repel',()=>{sign*=-1;note(sign>0?'Attraction':'Repulsion');});const bs=Array.from({length:25},(_,i)=>sim.sphere(.25,1,new T.Vector3((i%5-2)*1.15,.3,(Math.floor(i/5)-2)*1.15),0x6aa9e8));const marker=ball(T,scene,.15,0xf4b661);sim.world.addEventListener('preStep',()=>{if(!pointer.active)return;for(let {body} of bs){let dx=pointer.point.x-body.position.x,dz=pointer.point.z-body.position.z,d=Math.hypot(dx,dz);if(d<1e-5)continue;let f=sign*Math.min(24,+k.value/(d*d+.4));body.applyForce(new CANNON.Vec3(f*dx/d,0,f*dz/d));}});return(t,dt)=>{if(pointer.active)marker.position.copy(pointer.point).add(new T.Vector3(0,.35,0));sim.step(dt);};
}
