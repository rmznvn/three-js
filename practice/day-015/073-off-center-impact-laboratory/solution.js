// Off-center impact laboratory — reconstructed reference implementation.
// See README.md and handbook chapter 16 for requirements and mathematics.
import * as CANNON from 'cannon-es';
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker,physics } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use Δv=J/m and ΔL=r×J. For a box with principal inertia Iy, Δωy=L_y/Iy along its initial principal axis.
  const sim=physics(ctx,false),p=panel('Off-center impact'),j=slider(p,'Impulse',1,12,6,.5),r=slider(p,'Offset z',0,.6,.5,.05);const a=sim.box(new T.Vector3(.5,.5,.65),2,new T.Vector3(-2,0,-2),0x73a8e3),b=sim.box(new T.Vector3(.5,.5,.65),2,new T.Vector3(-2,0,2),0xe5ae63),marker=ball(T,scene,.08,0xf5d28b);button(p,'Reset & apply',()=>{[a,b].forEach((o,i)=>{o.body.position.set(-2,0,i?2:-2);o.body.velocity.set(0,0,0);o.body.angularVelocity.set(0,0,0);o.body.quaternion.set(0,0,0,1);o.body.wakeUp();});a.body.applyImpulse(new CANNON.Vec3(+j.value,0,0));b.body.applyImpulse(new CANNON.Vec3(+j.value,0,0),new CANNON.Vec3(0,0,+r.value));note('Expected vx '+(+j.value/2).toFixed(2)+'; expected ωy '+(+r.value*+j.value/b.body.inertia.y).toFixed(2)+'; measured '+b.body.angularVelocity.y.toFixed(2));});return(t,dt)=>{sim.step(dt);marker.position.set(b.body.position.x,b.body.position.y,b.body.position.z+ +r.value);};
}
