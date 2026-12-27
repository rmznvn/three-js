// Hexagonal breathing surface — reconstructed reference implementation.
// See README.md and handbook chapter 13 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Offset alternate rows and derive oscillation phase from radius.
  const ms=[];for(let r=0;r<9;r++)for(let c=0;c<9;c++){let m=new T.Mesh(new T.CylinderGeometry(.39,.39,.5,6),new T.MeshStandardMaterial({color:0x69a6e5}));m.position.set((c-4)*.75+(r%2)*.375,0,(r-4)*.65);scene.add(m);ms.push(m);}return t=>ms.forEach(m=>{m.scale.y=1+.65*Math.sin(2*t-Math.hypot(m.position.x,m.position.z));m.position.y=.25*m.scale.y;});
}
