// Robotic arm — reconstructed reference implementation.
// See README.md and handbook chapter 04 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Place each joint at the end of its parent segment.
  const shoulder=new T.Group(), elbow=new T.Group();scene.add(shoulder);cube(T,shoulder,1).scale.set(.45,2,.45);shoulder.children[0].position.y=1;elbow.position.y=2;shoulder.add(elbow);const fore=cube(T,elbow,1,0xeab65e);fore.scale.set(.4,1.6,.4);fore.position.y=.8;return t=>{shoulder.rotation.z=.7*Math.sin(t);elbow.rotation.z=1.1*Math.cos(t*1.3);};
}
