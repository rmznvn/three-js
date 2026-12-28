import { importProduct, bounds, normalizeModel, fitCamera, floor, panel } from '../model-tools.js';
export default async function build({THREE,scene,camera,renderer,controls}) {
  const originals=await Promise.all([0,1,2].map(i=>importProduct(i)));
  const group=new THREE.Group();scene.add(group);floor(scene,24);
  const ui=panel(renderer), info=ui.label('');
  function display(normalized) {
    group.clear(); let cursor=0; const maxes=[];
    for(const source of originals) {
      const model=source.clone(true);
      // Measure before attaching the model to the layout parent.
      const root=normalized?normalizeModel(model,3):model;
      const b=bounds(root), size=b.getSize(new THREE.Vector3()), center=b.getCenter(new THREE.Vector3());
      root.position.x+=cursor-center.x+size.x/2;
      root.position.y-=b.min.y;root.position.z-=center.z;
      group.add(root);cursor+=size.x+1;
      maxes.push(Math.max(size.x,size.y,size.z).toFixed(2));
      group.add(new THREE.Box3Helper(bounds(root),0xffc86e));
    }
    info.textContent=(normalized?'Normalized':'Original')+' max dimensions: '+maxes.join(', ');
    fitCamera(group,camera,controls);
  }
  ui.button('Original scale',()=>display(false));ui.button('Normalize to 3',()=>display(true));
  display(true);
}
