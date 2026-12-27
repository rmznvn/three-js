// Mathematical ray explorer — reconstructed reference implementation.
// See README.md and handbook chapter 14 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Raycaster.setFromCamera uses NDC; intersect a Plane for world coordinates.
  const p=groundPointer(ctx),m=ball(T,scene,.18,0xf4b66d),l=line(T,scene,[new T.Vector3(),new T.Vector3()]);return()=>{if(p.active){m.position.copy(p.point);const a=l.geometry.attributes.position;a.setXYZ(0,camera.position.x,camera.position.y,camera.position.z);a.setXYZ(1,p.point.x,p.point.y,p.point.z);a.needsUpdate=true;note(p.point.toArray().map(n=>n.toFixed(2)).join(', '));}};
}
