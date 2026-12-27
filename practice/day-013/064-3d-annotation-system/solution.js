// 3D annotation system — reconstructed reference implementation.
// See README.md and handbook chapter 14 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Project world coordinates through camera to NDC and map to canvas pixels.
  const m=ball(T,scene,.7),label=document.createElement('div');label.textContent='Tracked object';label.style.cssText='position:absolute;background:#29384b;padding:5px 8px;border-radius:6px;pointer-events:none';renderer.domElement.parentElement.append(label);return t=>{m.position.set(2*Math.cos(t),.5+Math.sin(t),2*Math.sin(t));const p=m.position.clone().project(camera);label.style.left=(p.x*.5+.5)*renderer.domElement.clientWidth+'px';label.style.top=(-p.y*.5+.5)*renderer.domElement.clientHeight+'px';label.hidden=p.z>1||p.z< -1;};
}
