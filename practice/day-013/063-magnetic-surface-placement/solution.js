// Magnetic surface placement — reconstructed reference implementation.
// See README.md and handbook chapter 14 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Round each projected coordinate to the nearest grid multiple.
  const ground=new T.GridHelper(10,20);scene.add(ground);const p=groundPointer(ctx),m=cube(T,scene,.5,0xeab55f);return()=>{if(p.active)m.position.set(Math.round(p.point.x*2)/2,.25,Math.round(p.point.z*2)/2);};
}
