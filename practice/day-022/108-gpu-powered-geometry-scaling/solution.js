import {blueFragment,normalizedSine,frame,panel,control,output} from '../shader-tools.js';
export default function build({THREE,scene,camera,renderer,controls}){
  const geometry=new THREE.PlaneGeometry(1.6,1.6);
  // CPU culling must allow the maximum shader-deformed width.
  geometry.boundingSphere=new THREE.Sphere(new THREE.Vector3(),Math.hypot(.8*2.5,.8));
  const uniforms={uScale:{value:1}};
  const material=new THREE.ShaderMaterial({uniforms,side:THREE.DoubleSide,
    vertexShader:`
    uniform float uScale;
    void main(){
      vec3 p=position; // local copy; original CPU buffer is never written
      p.x*=uScale;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
    }`,fragmentShader:blueFragment});
  scene.add(new THREE.Mesh(geometry,material));
  const outline=new THREE.LineSegments(new THREE.EdgesGeometry(geometry),
     new THREE.LineBasicMaterial({color:0xffffff,depthTest:false,transparent:true,opacity:.7}));
  outline.renderOrder=1;scene.add(outline);
  frame(camera,controls,8);
  const root=panel(renderer,'Vertex shader scaling');
  let automatic=true;
  const slider=control(root,'Manual X scale',{min:.25,max:2.5,step:.05,value:1},n=>{
    automatic=false;uniforms.uScale.value=n;button.textContent='Resume animation';
  });
  const button=document.createElement('button');button.type='button';
  button.textContent='Pause animation';button.style.marginTop='8px';root.append(button);
  button.onclick=()=>{automatic=!automatic;button.textContent=automatic?'Pause animation':'Resume animation';};
  const info=output(root);
  return time=>{
    if(automatic){
      uniforms.uScale.value=.25+2.25*normalizedSine(1.5*time);
      slider.value=String(uniforms.uScale.value);
    }
    info.textContent='uScale = '+uniforms.uScale.value.toFixed(2)+' · white: original outline';
  };
}
