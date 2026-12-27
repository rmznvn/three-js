// Spring-driven floating product — reconstructed reference implementation.
// See README.md and handbook chapter 17 for requirements and mathematics.
import * as CANNON from 'cannon-es';
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker,physics } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Apply Hooke's law minus damping to each position error component. Critical damping is c=2√(km).
  const sim=physics(ctx,false),p=panel('Spring follower'),pointer=groundPointer(ctx),m=slider(p,'Mass',.5,4,2,.1),k=slider(p,'Stiffness',2,50,18,1),c=slider(p,'Damping',0,30,6,.5),b=sim.box(new T.Vector3(.7,.25,.45),2,new T.Vector3(0,1,0),0x7bb2e7);[.4,1,1.6].forEach(z=>button(p,'ζ = '+z,()=>c.value=String(z*2*Math.sqrt(+k.value*+m.value))));m.oninput=()=>{b.body.mass=+m.value;b.body.updateMassProperties();};sim.world.addEventListener('preStep',()=>{let target=pointer.active?pointer.point:new T.Vector3();let error=new CANNON.Vec3(target.x-b.body.position.x,1-b.body.position.y,target.z-b.body.position.z);let f=new CANNON.Vec3(error.x*+k.value-b.body.velocity.x*+c.value,error.y*+k.value-b.body.velocity.y*+c.value,error.z*+k.value-b.body.velocity.z*+c.value);b.body.applyForce(f);});return(t,dt)=>{sim.step(dt);note('Damping ratio '+(+c.value/(2*Math.sqrt(+k.value*+m.value))).toFixed(2));};
}
