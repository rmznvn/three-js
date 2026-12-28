import { importProduct, normalizeModel, independentClone, floor, fitCamera, panel } from '../model-tools.js';
export default async function build({THREE,scene,camera,renderer,controls}) {
  const original=await importProduct(0), group=new THREE.Group();
  scene.add(group);floor(scene,16);const variants=[];
  for(let i=0;i<3;i++){
    const copy=independentClone(original);
    const product=normalizeModel(copy,2.8);product.position.x=(i-1)*3.8;group.add(product);variants.push(copy);
  }
  const ui=panel(renderer), label=ui.label('Select variant 1');
  let selected=0;
  variants.forEach((_,i)=>ui.button('Variant '+(i+1),()=>{selected=i;label.textContent='Selected variant '+(i+1);}));
  const input=document.createElement('input');input.type='color';input.value='#55aaff';input.setAttribute('aria-label','Selected variant finish');
  input.addEventListener('input',()=>variants[selected].traverse(o=>{
    if(o.isMesh)for(const m of [].concat(o.material))if(m.name==='Body finish')m.color.set(input.value);
  }));
  ui.element.append(input);fitCamera(group,camera,controls);
}
