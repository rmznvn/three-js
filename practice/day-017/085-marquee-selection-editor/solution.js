import {box,ground,label,capturedGesture,setHighlight} from '../interaction-tools.js';
export default function build({THREE,scene,camera,renderer,controls}){
  ground(scene,14);
  const cubes=Array.from({length:25},(_,i)=>box(scene,((i%5)-2)*2,.5,(Math.floor(i/5)-2)*2,1,1,1));
  const canvas=renderer.domElement,stage=canvas.parentElement,info=label(renderer,'Shift + left drag to select · normal drag orbits the camera');
  const rectangle=document.createElement('div');
  Object.assign(rectangle.style,{position:'absolute',display:'none',pointerEvents:'none',background:'#78a6de33',border:'1px solid #a6d3ff',boxSizing:'border-box'});
  stage.append(rectangle);let origin=null;
  function point(e){const r=canvas.getBoundingClientRect();return {x:Math.max(0,Math.min(r.width,e.clientX-r.left)),y:Math.max(0,Math.min(r.height,e.clientY-r.top))};}
  function update(p){
    const x0=Math.min(origin.x,p.x),x1=Math.max(origin.x,p.x),y0=Math.min(origin.y,p.y),y1=Math.max(origin.y,p.y);
    const r=canvas.getBoundingClientRect(),s=stage.getBoundingClientRect();
    Object.assign(rectangle.style,{left:(r.left-s.left+x0)+'px',top:(r.top-s.top+y0)+'px',width:(x1-x0)+'px',height:(y1-y0)+'px'});
    camera.updateMatrixWorld();scene.updateMatrixWorld(true);let count=0;
    for(const mesh of cubes){
      const world=mesh.getWorldPosition(new THREE.Vector3());
      const cameraLocal=world.clone().applyMatrix4(camera.matrixWorldInverse);
      const ndc=world.project(camera);
      const x=(ndc.x+1)*r.width/2,y=(1-ndc.y)*r.height/2;
      const inside=cameraLocal.z<0&&ndc.z>=-1&&ndc.z<=1&&x>=x0&&x<=x1&&y>=y0&&y<=y1;
      setHighlight(mesh,inside);if(inside)count++;
    }
    info.textContent=count+' selected center(s) · Shift + drag';
  }
  capturedGesture(canvas,controls,{
    start(e){if(!e.shiftKey)return false;origin=point(e);rectangle.style.display='block';update(origin);return true;},
    move(e){update(point(e));},
    end(e){if(e.type==='pointerup')update(point(e));rectangle.style.display='none';origin=null;}
  });
}
