// Procedural light-trail installation — reconstructed reference implementation.
// See README.md and handbook chapter 12 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Sample previous arc-length progress values for each trail and update its buffer.
  const c=new T.CatmullRomCurve3(Array.from({length:12},(_,i)=>{let a=i*Math.PI/6;return new T.Vector3(3*Math.cos(a),Math.sin(a*3),3*Math.sin(a));}),true);const trails=Array.from({length:4},()=>line(T,scene,Array.from({length:36},()=>new T.Vector3()),0x65d8e2));return t=>trails.forEach((l,j)=>{const a=l.geometry.attributes.position;for(let i=0;i<a.count;i++){let p=c.getPointAt(((t*.13+j/4-i*.003)%1+1)%1);a.setXYZ(i,p.x,p.y,p.z);}a.needsUpdate=true;});
}
