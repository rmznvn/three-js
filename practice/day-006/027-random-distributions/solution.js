// Random distributions — reconstructed reference implementation.
// See README.md and handbook chapter 07 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Sample r=Ru versus r=R√u and compare density.
  for(let k=0;k<2;k++){let g=scatter(T,scene,1500,()=>{let u=Math.random(),r=2.5*(k?Math.sqrt(u):u),a=Math.random()*6.283;return new T.Vector3(r*Math.cos(a),0,r*Math.sin(a));});g.position.x=k?3:-3;}
}
