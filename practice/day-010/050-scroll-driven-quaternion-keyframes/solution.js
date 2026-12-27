// Scroll-driven quaternion keyframes — reconstructed reference implementation.
// See README.md and handbook chapter 11 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Determine current segment and local interpolation t; use slerpQuaternions.
  const m=cube(T,scene,1.8),p=panel('Scroll inside panel'),track=document.createElement('div');track.style.cssText='height:100px;overflow:auto;border:1px solid #71819b';track.innerHTML='<div style="height:650px;padding:8px">Scroll to rotate</div>';p.append(track);const qs=[0,Math.PI*.7,Math.PI*1.4].map(a=>new T.Quaternion().setFromAxisAngle(new T.Vector3(.4,1,.2).normalize(),a));return()=>{let u=track.scrollTop/(track.scrollHeight-track.clientHeight),s=Math.min(1,Math.floor(u*2));m.quaternion.slerpQuaternions(qs[s],qs[s+1],u*2-s);};
}
