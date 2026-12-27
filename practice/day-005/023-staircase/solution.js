// Staircase — reconstructed reference implementation.
// See README.md and handbook chapter 06 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Compute position from the index, share geometry.
  for(let i=0;i<16;i++){const m=cube(T,scene,1);m.scale.set(1,.24,1.4);m.position.set((i-7)*.55,i*.24-1.5,0);}
}
