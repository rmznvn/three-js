import { loadAsset,fitCamera,floor,panel,slider } from '../asset-tools.js';

export default async function build({THREE,scene,camera,renderer,controls}){
  const assembly=await loadAsset('assembly');scene.add(assembly);floor(scene,10);
  const names=['Base','Shoulder','Elbow','LampHead'];
  const [base,shoulder,elbow,head]=names.map(name=>assembly.getObjectByName(name));
  if(!base||!shoulder||!elbow||!head)throw new Error('Missing named joint in exported GLB');
  let sTarget=0,eTarget=0,automatic=false;
  const ui=panel(renderer),deg=THREE.MathUtils.degToRad;
  const a=slider(ui,'Shoulder',-60,60,1,0,v=>{automatic=false;sTarget=deg(v);});
  const b=slider(ui,'Elbow',-90,90,1,0,v=>{automatic=false;eTarget=deg(v);});
  function setPose(s,e){a.value=String(s);b.value=String(e);a.dispatchEvent(new Event('input'));b.dispatchEvent(new Event('input'));}
  ui.button('Reset joints',()=>setPose(0,0));ui.button('Auto pose',()=>{automatic=!automatic;});
  fitCamera(assembly,camera,controls,1.65);
  return (time,dt)=>{
    if(automatic){sTarget=deg(40*Math.sin(time));eTarget=deg(70*Math.cos(time*.7));}
    // Hierarchy propagation naturally moves the downstream parts.
    const alpha=1-Math.exp(-7*Math.min(dt,.1));
    shoulder.rotation.z=THREE.MathUtils.lerp(shoulder.rotation.z,sTarget,alpha);
    elbow.rotation.z=THREE.MathUtils.lerp(elbow.rotation.z,eTarget,alpha);
  };
}
