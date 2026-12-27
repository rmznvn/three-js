// Polygon — reconstructed reference implementation.
// See README.md and handbook chapter 06 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use angles 2πi/N, include the first point again only for a line.
  line(T,scene,Array.from({length:6},(_,i)=>new T.Vector3(3*Math.cos(i*2*Math.PI/5),0,3*Math.sin(i*2*Math.PI/5))));
}
