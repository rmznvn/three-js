// Particle fountain — reconstructed reference implementation.
// See README.md and handbook chapter 07 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Store velocity separately, integrate velocity and position with dt.
  const n=600,p=scatter(T,scene,n,()=>new T.Vector3()),a=p.geometry.attributes.position,v=Array.from({length:n},()=>new T.Vector3((Math.random()-.5)*2,2+Math.random()*4,(Math.random()-.5)*2));return(t,dt)=>{dt=Math.min(dt,.033);for(let i=0;i<n;i++){v[i].y-=3*dt;let y=a.getY(i)+v[i].y*dt;if(y<0){a.setXYZ(i,0,0,0);v[i].set((Math.random()-.5)*2,2+Math.random()*4,(Math.random()-.5)*2);}else a.setXYZ(i,a.getX(i)+v[i].x*dt,y,a.getZ(i)+v[i].z*dt);}a.needsUpdate=true;};
}
