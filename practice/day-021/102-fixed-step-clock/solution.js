import {panel,onPageExit,disposeOwned,fixedClock} from '../core.js';
export default function build({THREE,scene,renderer}) {
  const root=new THREE.Group();scene.add(root);
  const g=new THREE.SphereGeometry(.35,24,16);
  const a=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x60a5fa}));
  const b=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0xfbbf24}));
  root.add(a,b);
  let clock=fixedClock(), t=0, previous=0, analytic=0, slow=false, buffered=0,total=0;
  const ui=panel(renderer,'102 · Fixed simulation clock');
  ui.button('Toggle simulated 15 fps input',()=>{slow=!slow;buffered=0;});
  ui.button('Reset',()=>{clock=fixedClock();t=previous=analytic=buffered=total=0;});
  function place(mesh,phase,y){mesh.position.set(2*Math.cos(phase),y,2*Math.sin(phase));}
  onPageExit(()=>{disposeOwned(root);ui.dispose();});
  return (_elapsed,dt)=>{
    dt=Math.min(Math.max(dt,0),.1);
    buffered+=dt;let input=0;
    if(!slow || buffered>=1/15){input=buffered;buffered=0;}
    analytic+=input;
    const {steps,alpha}=clock.advance(input,h=>{previous=t;t+=h;total++;});
    place(a,previous+(t-previous)*alpha,1);
    place(b,analytic,2);
    ui.status((slow?'15 fps input':'Normal input')+' · '+steps+' steps/frame · total '+total+' · simulation '+t.toFixed(2)+' s');
  };
}
