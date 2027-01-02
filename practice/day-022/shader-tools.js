// Display RGB (not a linear-light conversion). Reject non-finite numeric input.
export function clamp(value,min,max) {
  if (!Number.isFinite(value)) throw new TypeError('Expected a finite number');
  return Math.min(max,Math.max(min,value));
}
export function normalizeRGB(r,g,b,a=1) {
  const vector=[r,g,b].map(n=>clamp(n,0,255)/255).concat(clamp(a,0,1));
  // Keep the numeric vector precise; round only the source string.
  const glsl='vec4('+vector.map(n=>n.toFixed(6)).join(', ')+')';
  return {vector,glsl};
}
export function reverseRGB([r,g,b,a=1]) {
  const rgb=[r,g,b].map(n=>Math.round(clamp(n,0,1)*255));
  return {rgb,alpha:clamp(a,0,1),hex:'#'+rgb.map(n=>n.toString(16).padStart(2,'0')).join('')};
}
export const normalizedSine=t=>.5+.5*Math.sin(t);
export const displacement=(y,time,amplitude,frequency)=>amplitude*Math.sin(frequency*y+2*time);
export const vertexShader=`
void main(){
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
}`;
// Direct display values for these introductory unlit examples.
// The final output deliberately does not implement lighting, tone mapping or
// linear-to-output conversion; later lessons cover color-managed shading.
export const blueFragment=`
void main(){ gl_FragColor=vec4(0.2,0.5,0.9,1.0); }
`;
export function frame(camera,controls,z=7) {
  controls.target.set(0,0,0);
  camera.position.set(0,0,z);
  controls.update();
}
// The viewer reloads when switching exercises. Own only this demo's panel.
export function panel(renderer,title) {
  const root=document.createElement('section');
  Object.assign(root.style,{position:'absolute',top:'12px',left:'12px',
    maxWidth:'min(300px, calc(100% - 24px))',boxSizing:'border-box',
    background:'#18263aee',color:'#f0f5ff',padding:'12px',
    border:'1px solid #43576f',borderRadius:'8px',font:'13px system-ui',zIndex:5});
  const heading=document.createElement('strong'); heading.textContent=title;
  root.append(heading); renderer.domElement.parentElement.append(root);
  return root;
}
export function control(root,label,{min,max,step,value,type='range'},change) {
  const row=document.createElement('label');
  row.style.cssText='display:grid;grid-template-columns:1fr minmax(65px,1fr);gap:8px;align-items:center;margin-top:8px';
  const name=document.createElement('span');name.textContent=label;
  const input=document.createElement('input');input.type=type;
  Object.assign(input,{min,max,step,value});
  input.style.cssText='width:100%;min-width:0;box-sizing:border-box';
  input.addEventListener('input',()=>{if(input.value!==''&&Number.isFinite(input.valueAsNumber))change(input.valueAsNumber);});
  row.append(name,input);root.append(row);return input;
}
export function output(root) {
  const el=document.createElement('output');
  el.style.cssText='display:block;margin-top:8px;white-space:pre-wrap;overflow-wrap:anywhere';
  root.append(el);return el;
}
