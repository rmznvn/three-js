import { importProduct, normalizeModel, fitCamera, refitOnResize, floor, panel } from '../model-tools.js';
export default async function build({THREE,scene,camera,renderer,controls}) {
  const models=await Promise.all([0,1,2].map(async i=>normalizeModel(await importProduct(i),[1.6,3,5][i])));
  const group=new THREE.Group();scene.add(group);floor(scene,20);
  const ui=panel(renderer), label=ui.label('');
  let current;
  function select(i){group.clear();current=models[i];group.add(current);fitCamera(current,camera,controls);label.textContent='Product '+(i+1)+' · target size '+[1.6,3,5][i];}
  models.forEach((_,i)=>ui.button('Product '+(i+1),()=>select(i)));
  ui.button('Refit',()=>fitCamera(current,camera,controls));select(1);
  // The viewer updates camera.aspect during resize; refit when it changes.
  return refitOnResize(camera,controls,()=>current);
}
