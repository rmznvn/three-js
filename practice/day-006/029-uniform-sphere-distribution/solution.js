// Uniform sphere distribution — reconstructed reference implementation.
// See README.md and handbook chapter 07 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Sample y uniformly and azimuth uniformly; horizontal radius is sqrt(R²−y²).
  scatter(T,scene,3000,()=>{let y=6*Math.random()-3,a=Math.random()*6.283,r=Math.sqrt(9-y*y);return new T.Vector3(r*Math.cos(a),y,r*Math.sin(a));});
}
