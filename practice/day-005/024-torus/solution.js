// Torus — reconstructed reference implementation.
// See README.md and handbook chapter 06 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Sample u and v; join each grid cell as two triangles.
  surface(T,scene,64,24,(u,v)=>new T.Vector3((2+.6*Math.cos(v*6.283))*Math.cos(u*6.283),.6*Math.sin(v*6.283),(2+.6*Math.cos(v*6.283))*Math.sin(u*6.283)));
}
