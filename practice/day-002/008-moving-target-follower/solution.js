// Moving-target follower — reconstructed reference implementation.
// See README.md and handbook chapter 03 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Normalize the displacement, cap the step by the remaining distance.
  const target=ball(T,scene,.35,0xeab65e), follower=cube(T,scene,.55,0x579ce0);return (t,dt)=>{target.position.set(4*Math.cos(t),0,4*Math.sin(t));let d=target.position.clone().sub(follower.position);let length=d.length();if(length>0)follower.position.addScaledVector(d,Math.min(1,2*dt/length));};
}
