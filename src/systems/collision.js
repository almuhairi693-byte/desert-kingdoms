export class CollisionSystem{
 constructor(p=[]){this.pillars=p}
 addPillar(x,z,r){this.pillars.push({x,z,radius:r})}
 resolve(x,z,pr){
  let ox=x,oz=z;
  for(const p of this.pillars){
   const dx=ox-p.x,dz=oz-p.z,min=p.radius+pr,d2=dx*dx+dz*dz;
   if(d2<min*min&&d2>1e-4){const d=Math.sqrt(d2),push=(min-d)/d;ox+=dx*push;oz+=dz*push}
  }
  return{x:ox,z:oz};
 }
}
