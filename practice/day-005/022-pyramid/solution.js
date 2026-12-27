// Pyramid — reconstructed reference implementation.
// See README.md and handbook chapter 06 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Build four side triangles and two base triangles; compute normals.
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,0,-1,1,0,-1,1,0,1,-1,0,1,0,2,0],3));g.setIndex([0,4,1,1,4,2,2,4,3,3,4,0,0,1,2,0,2,3]);g.computeVertexNormals();scene.add(new T.Mesh(g,new T.MeshStandardMaterial({color:0x5f9bdf,side:T.DoubleSide,flatShading:true})));
}
