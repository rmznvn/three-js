import {box,ground,label,dragOnPlane} from '../interaction-tools.js';
export default function build(context) {
  const {scene,renderer}=context;const half=5;ground(scene,10);
  const items=[[-3,-2,2,1.5], [1,-2,2,2],[-2,2,1.5,2],[2,2,2,1]].map(([x,z,w,d],i)=>{
    const m=box(scene,x,.5,z,w,1,d,[0x72a7d9,0x74b9a1,0x9c83c6,0xcd9968][i]);m.userData.hx=w/2;m.userData.hz=d/2;return m;
  });
  const info=label(renderer,'Drag furniture · 1-unit snap · no overlaps');
  dragOnPlane(context,items,(mesh,p)=>{
    const x=Math.round(p.x),z=Math.round(p.z),{hx,hz}=mesh.userData;
    const inside=Math.abs(x)+hx<=half&&Math.abs(z)+hz<=half;
    const overlap=items.some(other=>other!==mesh&&Math.abs(x-other.position.x)<hx+other.userData.hx&&Math.abs(z-other.position.z)<hz+other.userData.hz);
    // Keep the previous valid position when a candidate fails.
    if(inside&&!overlap){mesh.position.x=x;mesh.position.z=z;info.textContent='Valid grid position: '+x+', '+z;}
    else info.textContent=inside?'Blocked: furniture overlap':'Blocked: outside floor plan';
  },()=>{info.textContent='Drag furniture · 1-unit snap · no overlaps';});
}
