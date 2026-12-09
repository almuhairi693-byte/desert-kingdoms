import * as THREE from 'three';
import { WORLD } from '../config.js';
function hash(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)}
function noise(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function fbm(x,y){let v=0,a=1,f=1;for(let i=0;i<5;i++){v+=noise(x*f,y*f)*a;a*=.5;f*=2}return v}
export function terrainHeight(x,z){const nx=x*0.0022,nz=z*0.0022;let h=fbm(nx,nz)*34;h+=Math.sin(x*0.012)*3.2+Math.cos(z*0.014)*2.8;h+=fbm(nx*4.5,nz*4.5)*4.5;h+=Math.max(0,1-Math.abs(x)/900)*18*fbm(nx*2,nz*2);return h}
export function createDesert(scene,detail=200){
 const g=new THREE.PlaneGeometry(WORLD.size,WORLD.size,detail,detail);g.rotateX(-Math.PI/2);
 const p=g.attributes.position,cols=[];const lo=new THREE.Color(0xc9a467),hi=new THREE.Color(0xe6c894),rk=new THREE.Color(0x8d6b4f);
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=terrainHeight(x,z);p.setY(i,h);const t=THREE.MathUtils.clamp((h+8)/45,0,1);const c=lo.clone().lerp(hi,t);if(h>26)c.lerp(rk,Math.min(1,(h-26)/14));cols.push(c.r,c.g,c.b)}
 g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));g.computeVertexNormals();
 const ground=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,metalness:.02}));ground.receiveShadow=true;scene.add(ground);
 const scatter=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:0x9d7c58,roughness:1}),600);
 const d=new THREE.Object3D();
 for(let i=0;i<600;i++){const x=(Math.random()-.5)*WORLD.size*.9,z=(Math.random()-.5)*WORLD.size*.9;d.position.set(x,terrainHeight(x,z)+.3,z);d.rotation.set(Math.random(),Math.random()*6.28,Math.random());d.scale.setScalar(.4+Math.random()*1.6);d.updateMatrix();scatter.setMatrixAt(i,d.matrix)}
 scatter.castShadow=true;scatter.receiveShadow=true;scene.add(scatter);
 const palms=new THREE.Group();
 const palmMat=new THREE.MeshStandardMaterial({color:0x6b7a3a,roughness:.9});
 const trunkMat=new THREE.MeshStandardMaterial({color:0x7a5a3a,roughness:1});
 for(let i=0;i<26;i++){
  const x=(Math.random()-.5)*1800,z=(Math.random()-.5)*1800,y=terrainHeight(x,z);
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18,.28,4.2,7),trunkMat);trunk.position.set(x,y+2.1,z);trunk.castShadow=true;palms.add(trunk);
  for(let k=0;k<6;k++){const leaf=new THREE.Mesh(new THREE.ConeGeometry(.45,2.6,5),palmMat);leaf.position.set(x+Math.cos(k/6*6.28)*.5,y+4.3,z+Math.sin(k/6*6.28)*.5);leaf.rotation.set(Math.cos(k)*.9,0,Math.sin(k)*.9);palms.add(leaf)}
 }
 scene.add(palms);
 return{ground};
}
