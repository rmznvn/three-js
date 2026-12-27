// Interactive spline sculptor — reconstructed reference implementation.
// See README.md and handbook chapter 12 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Recreate the spline after control point changes and dispose obsolete buffer geometry.
  const points=[[-4,0,0],[-2,1,1],[0,2,0],[2,1,-1],[4,0,0]].map(p=>new T.Vector3(...p));const markers=points.map(p=>{let m=ball(T,scene,.16,0xf1b560);m.position.copy(p);return m;});let l=line(T,scene,[]);const p=panel('Spline sculptor'),h=slider(p,'Middle Y',-3,4,2,.1);const rebuild=()=>{points[2].y=+h.value;markers[2].position.copy(points[2]);const curve=new T.CatmullRomCurve3(points);l.geometry.dispose();l.geometry=new T.BufferGeometry().setFromPoints(curve.getPoints(100));};h.oninput=rebuild;rebuild();
}
