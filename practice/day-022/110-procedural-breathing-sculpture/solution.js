import {frame,panel,control,output} from '../shader-tools.js';
export default function build({THREE,scene,camera,renderer,controls}){
  const radius=1.2,maxAmplitude=.4;
  const geometry=new THREE.SphereGeometry(radius,96,64);
  geometry.boundingSphere=new THREE.Sphere(new THREE.Vector3(),radius+maxAmplitude);
  const uniforms={uTime:{value:0},uAmplitude:{value:.24},uFrequency:{value:6}};
  const material=new THREE.ShaderMaterial({uniforms,wireframe:true,
    vertexShader:`
    uniform float uTime;
    uniform float uAmplitude;
    uniform float uFrequency;
    void main(){
      float d=uAmplitude*sin(uFrequency*position.y+2.0*uTime);
      vec3 p=position+normal*d;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
    }`,
    fragmentShader:`
    uniform float uTime;
    void main(){
      float t=0.5+0.5*sin(uTime*2.0);
      gl_FragColor=vec4(mix(vec3(0.14,0.43,0.95),vec3(1.0,0.62,0.16),t),1.0);
    }`});
  const mesh=new THREE.Mesh(geometry,material);scene.add(mesh);
  frame(camera,controls,7);camera.position.set(2.7,1.6,6);controls.update();
  const root=panel(renderer,'Normal displacement');
  control(root,'Amplitude',{min:0,max:maxAmplitude,step:.01,value:.24},n=>{uniforms.uAmplitude.value=n;});
  control(root,'Spatial frequency',{min:1,max:12,step:1,value:6},n=>{uniforms.uFrequency.value=n;});
  const label=document.createElement('label');label.style.cssText='display:block;margin-top:8px';
  const toggle=document.createElement('input');toggle.type='checkbox';toggle.checked=true;
  toggle.onchange=()=>{material.wireframe=toggle.checked;};
  label.append(toggle,' Wireframe');root.append(label);
  const info=output(root);
  info.textContent='Bounding radius '+(radius+maxAmplitude).toFixed(2)+' · solid mode shows the silhouette; wireframe reveals the moving vertices.';
  return time=>{uniforms.uTime.value=time;};
}
