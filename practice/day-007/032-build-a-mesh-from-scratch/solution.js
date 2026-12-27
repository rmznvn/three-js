// Build a mesh from scratch — reconstructed reference implementation.
// See README.md and handbook chapter 06 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Two triangles share a diagonal; compute normals after indexing.
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-2,0,-2,2,0,-2,2,0,2,-2,0,2],3));g.setIndex([0,2,1,0,3,2]);g.computeVertexNormals();scene.add(new T.Mesh(g,new T.MeshStandardMaterial({color:0x5fa8e9,side:T.DoubleSide,wireframe:true})));
}
