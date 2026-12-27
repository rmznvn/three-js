// Target-tracking spacecraft — reconstructed reference implementation.
// See README.md and handbook chapter 11 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Compute lookAt orientation on a temporary object and slerp.
  const ship=cube(T,scene,.7);ship.scale.z=2; const target=ball(T,scene,.35,0xf4b66d), temp=new T.Object3D();return(t,dt)=>{target.position.set(4*Math.cos(t),Math.sin(2*t),4*Math.sin(t));temp.position.copy(ship.position);temp.lookAt(target.position);ship.quaternion.slerp(temp.quaternion,1-Math.exp(-4*dt));};
}
