import { loadAsset,fitCamera,panel,slider } from '../asset-tools.js';

export default async function build({THREE,scene,camera,renderer,controls}){
  const model=await loadAsset('facade');let mesh;
  model.traverse(o=>{if(o.isMesh&&!mesh)mesh=o;});
  if(!mesh||Array.isArray(mesh.material))throw new Error('Expected one imported mesh with one material');
  model.updateWorldMatrix(true,true);
  // Bake the original GLB's world transform into the reused geometry.
  const geometry=mesh.geometry.clone().applyMatrix4(mesh.matrixWorld);
  geometry.center();geometry.computeBoundingBox();
  const size=geometry.boundingBox.getSize(new THREE.Vector3());
  const cols=20,rows=15,count=cols*rows,spacingX=size.x+.10,spacingY=size.y+.10;
  const tiles=new THREE.InstancedMesh(geometry,mesh.material,count);
  tiles.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  // Dynamic depth variation changes the bounding volume; don't cull against stale bounds.
  tiles.frustumCulled=false;scene.add(tiles);
  const temp=new THREE.Object3D();
  let amplitude=.65,frequency=.5;
  const ui=panel(renderer),info=ui.label('300 instances');
  slider(ui,'Amplitude',0,1,.05,amplitude,v=>{amplitude=v;});
  slider(ui,'Frequency',.1,1.5,.05,frequency,v=>{frequency=v;});
  function update(time){
    for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
      const x=(col-(cols-1)/2)*spacingX,y=(row-(rows-1)/2)*spacingY;
      const z=amplitude*Math.sin(frequency*x+frequency*y+1.6*time);
      temp.position.set(x,y,z);temp.updateMatrix();
      tiles.setMatrixAt(row*cols+col,temp.matrix);
    }
    tiles.instanceMatrix.needsUpdate=true;
    info.textContent=count+' instances · previous frame draw calls: '+renderer.info.render.calls;
  }
  update(0);tiles.computeBoundingSphere();
  camera.position.set(6,5,24);controls.target.set(0,0,0);controls.update();
  fitCamera(tiles,camera,controls,1.25);
  return update;
}
