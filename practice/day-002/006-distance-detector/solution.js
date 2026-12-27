// Distance detector — reconstructed reference implementation.
// See README.md and handbook chapter 02 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Measure positions with distanceTo; compare against radius.
  const a=cube(T,scene,1,0x69a9fa), b=ball(T,scene,.5,0xffb865); b.position.x=2; return t=>{a.position.x=3*Math.sin(t);const d=a.position.distanceTo(b.position);a.material.color.set(d<2?0x72d8a0:0x69a9fa); note('Distance: '+d.toFixed(2));};
}
