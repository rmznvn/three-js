import { importProduct, normalizeModel, floor, fitCamera, panel } from '../model-tools.js';
export default async function build({THREE,scene,camera,renderer,controls}) {
  const group=new THREE.Group();scene.add(group);floor(scene,18);
  const count=6,radius=4,step=Math.PI*2/count;
  const models=await Promise.all(Array.from({length:count},(_,i)=>importProduct(i)));
  models.forEach((model,i)=>{
    const theta=step*i,root=normalizeModel(model,2);
    // Local +Z points away from the center.
    root.position.set(radius*Math.sin(theta),0,radius*Math.cos(theta));
    root.rotation.y=theta;group.add(root);
  });
  const ui=panel(renderer), label=ui.label('Product 1 / 6');
  let selected=0,target=0;
  function move(delta){selected=(selected+delta+count)%count;target-=delta*step;label.textContent='Product '+(selected+1)+' / '+count;}
  ui.button('Previous',()=>move(-1));ui.button('Next',()=>move(1));
  camera.position.set(0,5,12);fitCamera(group,camera,controls);
  // Keep an unwrapped target so the transition stays continuous at the wrap.
  return (_t,dt)=>{group.rotation.y+=(target-group.rotation.y)*(1-Math.exp(-7*Math.min(dt,.1)));};
}
