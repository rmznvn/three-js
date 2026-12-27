// Constant-speed racing laboratory — reconstructed reference implementation.
// See README.md and handbook chapter 12 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use getPoint versus getPointAt; show their different progress.
  const c=new T.CatmullRomCurve3([new T.Vector3(-5,0,0),new T.Vector3(-4,0,1),new T.Vector3(0,0,3),new T.Vector3(5,0,0),new T.Vector3(1,0,-3)],true);line(T,scene,c.getPoints(200));const a=ball(T,scene,.24,0xf0ac58),b=ball(T,scene,.24,0x6eacfe);return t=>{let u=t*.12%1;a.position.copy(c.getPoint(u));b.position.copy(c.getPointAt(u));b.position.y=.45;};
}
