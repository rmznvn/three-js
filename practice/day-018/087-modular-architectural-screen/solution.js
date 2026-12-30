import { loadAsset,bounds,fitCamera,floor,panel,slider } from '../asset-tools.js';

export default async function build({THREE,scene,camera,renderer,controls}){
  const source=await loadAsset('screen');
  const box=bounds(source),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3());
  // Normalize the imported origin so clones use their geometric centers.
  const module=new THREE.Group();source.position.sub(center);module.add(source);
  const screen=new THREE.Group();scene.add(screen);floor(scene,14);
  let count=8,gap=.20;
  const ui=panel(renderer),info=ui.label('');
  function rebuild(){
    screen.clear();
    for(let i=0;i<count;i++){
      const slat=module.clone(true);
      slat.position.set((i-(count-1)/2)*(size.x+gap),size.y/2,0);
      screen.add(slat);
    }
    info.textContent='Total width: '+(count*size.x+(count-1)*gap).toFixed(2);
  }
  slider(ui,'Slats',3,20,1,count,n=>{count=n;rebuild();});
  slider(ui,'Gap',.05,.50,.05,gap,n=>{gap=n;rebuild();});
  rebuild();fitCamera(screen,camera,controls,1.6);
  ui.button('Fit current screen',()=>fitCamera(screen,camera,controls,1.4));
}
