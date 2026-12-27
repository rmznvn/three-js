// Cinematic architectural flythrough — reconstructed reference implementation.
// See README.md and handbook chapter 12 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use arc-length position and a future point as the look target.
  for(let i=0;i<10;i++){let m=cube(T,scene,1);m.position.set((i-4.5)*1.3,0,(i%2?3:-3));m.scale.y=2+i%3;}const c=new T.CatmullRomCurve3([[-7,4,-5],[0,3,-5],[7,4,-5],[7,3,5],[0,2,5],[-7,4,5]].map(p=>new T.Vector3(...p)),true);controls.enabled=false;return t=>{let u=t*.035%1;camera.position.copy(c.getPointAt(u));controls.target.copy(c.getPointAt((u+.055)%1));};
}
