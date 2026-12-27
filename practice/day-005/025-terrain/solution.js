// Terrain — reconstructed reference implementation.
// See README.md and handbook chapter 06 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use y=f(x,z), sample a grid and connect adjacent vertices.
  surface(T,scene,60,60,(u,v)=>{let x=(u-.5)*10,z=(v-.5)*10;return new T.Vector3(x,.7*Math.sin(x)*Math.cos(z)+.25*Math.sin(2*x+z),z);});
}
