// Kinetic sculpture — reconstructed reference implementation.
// See README.md and handbook chapter 04 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // A child is transformed by each ancestor, creating compound motion.
  const root=new T.Group();scene.add(root);const rings=[];let parent=root;for(let i=0;i<3;i++){const g=new T.Group();parent.add(g);let ring=new T.Mesh(new T.TorusGeometry(3-i*.65,.045,12,64),new T.MeshStandardMaterial({color:0x65a8d9}));g.add(ring);ball(T,g,.16,0xeab65e).position.x=3-i*.65;rings.push(g);parent=g;}return t=>rings.forEach((g,i)=>{g.rotation.x=t*(.4+i*.2);g.rotation.y=t*(.2+i*.3);});
}
