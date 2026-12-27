// Diagonal-axis rotating crystal — reconstructed reference implementation.
// See README.md and handbook chapter 11 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Normalize (1,1,1) before creating the quaternion.
  const axis=new T.Vector3(1,1,1).normalize(); const m=new T.Mesh(new T.OctahedronGeometry(1.5),new T.MeshStandardMaterial({color:0x6b9ee0,flatShading:true}));scene.add(m);line(T,scene,[axis.clone().multiplyScalar(-3),axis.clone().multiplyScalar(3)]);return t=>m.quaternion.setFromAxisAngle(axis,t);
}
