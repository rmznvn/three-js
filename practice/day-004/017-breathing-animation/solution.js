// Breathing animation — reconstructed reference implementation.
// See README.md and handbook chapter 05 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Offset sin by a baseline of 1 and amplitude .3.
  const m=ball(T,scene,1);return t=>m.scale.setScalar(1+.3*Math.sin(2*t));
}
