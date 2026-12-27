// Optional TypeScript extension — independent of the original JavaScript exercises.
type Vec3 = Readonly<{x:number;y:number;z:number}>;
export function distance(a:Vec3,b:Vec3):number {
  return Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z);
}
export function direction(a:Vec3,b:Vec3):Vec3|null {
  const d=distance(a,b);
  return d===0?null:{x:(b.x-a.x)/d,y:(b.y-a.y)/d,z:(b.z-a.z)/d};
}
console.log(direction({x:1,y:0,z:2},{x:4,y:0,z:6})); // {x:0.6,y:0,z:0.8}
