// Ocean surface — reconstructed reference implementation.
// See README.md and handbook chapter 05 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Sum multiple sine waves with independent direction and frequency.
  const g=new T.PlaneGeometry(10,10,64,64);g.rotateX(-Math.PI/2);const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0x3885ad,side:T.DoubleSide,roughness:.35}));scene.add(m);let p=g.attributes.position;return t=>{for(let i=0;i<p.count;i++)p.setY(i,.45*Math.sin(p.getX(i)*1.4-t*2)+.22*Math.cos(p.getZ(i)*2+t));p.needsUpdate=true;g.computeVertexNormals();};
}
