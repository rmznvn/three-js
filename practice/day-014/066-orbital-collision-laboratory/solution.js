// Orbital collision laboratory — reconstructed reference implementation.
// See README.md and handbook chapter 15 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Compare squared center distance against squared sum of radii.
  const a=ball(T,scene,.75),b=ball(T,scene,.8,0xf2b563);return t=>{a.position.set(2*Math.cos(t),0,2*Math.sin(t));b.position.set(1+2*Math.cos(-t+.5),0,2*Math.sin(-t+.5));let hit=a.position.distanceToSquared(b.position)<=1.55**2;a.material.color.set(hit?0xef755d:0x5f9bdf);note(hit?'Overlap':'Separated');};
}
