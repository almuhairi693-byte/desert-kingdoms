import * as THREE from 'three';
const stone=new THREE.MeshStandardMaterial({color:0xb9a184,roughness:.95});
const darkStone=new THREE.MeshStandardMaterial({color:0x8e7a60,roughness:.95});
const wood=new THREE.MeshStandardMaterial({color:0x5a3d26,roughness:.9});
export const flags=[];

export function createBannerTexture(text,color='#8f2f24'){
 const c=document.createElement('canvas');c.width=512;c.height=320;
 const ctx=c.getContext('2d');
 ctx.fillStyle=color;ctx.fillRect(0,0,512,320);
 ctx.strokeStyle='#f5efe0';ctx.lineWidth=8;ctx.strokeRect(14,14,484,292);
 ctx.strokeStyle='#ffffff';ctx.lineWidth=12;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(150,240);ctx.lineTo(250,80);ctx.stroke();
 ctx.beginPath();ctx.moveTo(362,240);ctx.lineTo(262,80);ctx.stroke();
 ctx.strokeStyle='#c9a25f';ctx.lineWidth=7;
 ctx.beginPath();ctx.moveTo(170,110);ctx.lineTo(232,110);ctx.stroke();
 ctx.beginPath();ctx.moveTo(280,110);ctx.lineTo(342,110);ctx.stroke();
 ctx.fillStyle='#ffffff';ctx.font='bold 64px system-ui, sans-serif';ctx.textAlign='center';
 ctx.fillText(text,256,285);
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;return tex;
}

export function createFlag(text,color,scale=1){
 const geo=new THREE.PlaneGeometry(9*scale,5.6*scale,16,8);
 const mat=new THREE.MeshStandardMaterial({map:createBannerTexture(text,color),side:THREE.DoubleSide,roughness:.9});
 const mesh=new THREE.Mesh(geo,mat);mesh.castShadow=true;
 const base=geo.attributes.position.array.slice();
 flags.push({mesh,base,phase:Math.random()*6.28});
 return mesh;
}

export function createCastle(scene,x,z,{name='آل بومهير',color='#8f2f24',home=false,height=1}={}){
 const g=new THREE.Group();
 const wallH=8*height,wallT=2.2,half=32*height;
 for(const side of [-1,1]){
  const w=new THREE.Mesh(new THREE.BoxGeometry(half*2,wallH,wallT),stone);w.position.set(0,wallH/2,side*half);w.castShadow=true;w.receiveShadow=true;g.add(w);
  const w2=new THREE.Mesh(new THREE.BoxGeometry(wallT,wallH,half*2),stone);w2.position.set(side*half,wallH/2,0);w2.castShadow=true;w2.receiveShadow=true;g.add(w2);
 }
 for(const sx of [-1,1])for(const sz of [-1,1]){
  const tower=new THREE.Mesh(new THREE.CylinderGeometry(6*height,6.6*height,16*height,14),darkStone);
  tower.position.set(sx*half,8*height,sz*half);tower.castShadow=true;tower.receiveShadow=true;g.add(tower);
  const top=new THREE.Mesh(new THREE.CylinderGeometry(6.8*height,6.8*height,1.2,14),stone);
  top.position.set(sx*half,16.2*height,sz*half);g.add(top);
  const flag=createFlag(name,color,height);
  flag.position.set(sx*half,19.5*height,sz*half);g.add(flag);
 }
 const gate=new THREE.Mesh(new THREE.BoxGeometry(10,7,1.2),wood);gate.position.set(0,3.5,half+0.2);g.add(gate);
 const arch=new THREE.Mesh(new THREE.BoxGeometry(12,2,3),darkStone);arch.position.set(0,7.5,half);g.add(arch);
 const keep=new THREE.Mesh(new THREE.BoxGeometry(22*height,18*height,22*height),stone);keep.position.set(0,9*height,-6*height);keep.castShadow=true;keep.receiveShadow=true;g.add(keep);
 const keepTop=new THREE.Mesh(new THREE.BoxGeometry(24*height,1.4,24*height),darkStone);keepTop.position.set(0,18.4*height,-6*height);g.add(keepTop);
 const bigFlag=createFlag(name,color,1.6*height);bigFlag.position.set(0,26*height,-6*height);g.add(bigFlag);
 for(let i=-3;i<=3;i++){
  const crenel=new THREE.Mesh(new THREE.BoxGeometry(2,1.6,1.4),stone);
  crenel.position.set(i*4,wallH+0.8,half);g.add(crenel);
 }
 g.position.set(x,0,z);
 scene.add(g);
 return{group:g,position:new THREE.Vector3(x,0,z),name,home,captured:home};
}
