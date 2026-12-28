import { importProduct, bounds, normalizeModel, floor, pedestal, fitCamera, refitOnResize, panel } from '../model-tools.js';
export default async function build({THREE,scene,camera,renderer,controls}) {
  const gallery=new THREE.Group();scene.add(gallery);floor(scene,24);
  const ui=panel(renderer), label=ui.label('Loading assets…');
  let generation=0, gap=.7, simulate=false;
  async function rebuild() {
    const run=++generation;
    const results=await Promise.allSettled([0,1,2,3].map(i=>importProduct(i,simulate&&i===2)));
    if(run!==generation)return;
    gallery.clear();const exhibits=new THREE.Group();gallery.add(exhibits);let cursor=0,failures=0;
    for(const [i,result] of results.entries()){
      let root;
      if(result.status==='fulfilled')root=normalizeModel(result.value,[2.1,3.1,2.6,1.8][i]);
      else {failures++;root=new THREE.Group();const proxy=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:0xffa86a,wireframe:true}));proxy.position.y=.5;root.add(proxy);}
      const size=bounds(root).getSize(new THREE.Vector3());
      const width=size.x+.6,depth=size.z+.6,stand=pedestal(width,depth,.35);
      const exhibit=new THREE.Group();root.position.y=.35;exhibit.add(root,stand);
      exhibit.position.x=cursor+width/2;cursor+=width+gap;exhibits.add(exhibit);
    }
    const center=bounds(exhibits).getCenter(new THREE.Vector3());exhibits.position.x=-center.x;
    label.textContent=failures?failures+' failed import · wireframe placeholder':'4 loaded · gap '+gap.toFixed(1);
    fitCamera(gallery,camera,controls);
  }
  ui.button('Toggle failed import',()=>{simulate=!simulate;void rebuild();});
  const input=document.createElement('input');input.type='range';input.min='.2';input.max='2';input.step='.1';input.value=String(gap);input.setAttribute('aria-label','Pedestal gap');
  input.addEventListener('change',()=>{gap=Number(input.value);void rebuild();});ui.element.append(input);
  await rebuild();
  return refitOnResize(camera,controls,()=>gallery);
}
