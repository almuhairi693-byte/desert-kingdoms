import * as THREE from 'three';
import { WORLD } from '../config.js';
export function createEnvironment(scene){
 scene.background=new THREE.Color(0x9fc4e8);
 scene.fog=new THREE.Fog(WORLD.fogColor,WORLD.fogNear,WORLD.fogFar);
 const hemi=new THREE.HemisphereLight(WORLD.ambientColor,0xb98b52,.9);scene.add(hemi);
 const sun=new THREE.DirectionalLight(WORLD.sunColor,2.5);sun.position.set(180,240,120);sun.castShadow=true;
 sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.near=10;sun.shadow.camera.far=900;
 sun.shadow.camera.left=-260;sun.shadow.camera.right=260;sun.shadow.camera.top=260;sun.shadow.camera.bottom=-260;sun.shadow.bias=-.0006;
 scene.add(sun,sun.target);
 const sky=new THREE.Mesh(new THREE.SphereGeometry(1600,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,
  uniforms:{topColor:{value:new THREE.Color(0x2f6fb5)},horizonColor:{value:new THREE.Color(0xe8c48c)},sunDirection:{value:sun.position.clone().normalize()},night:{value:0}},
  vertexShader:`varying vec3 vW;void main(){vec4 wp=modelMatrix*vec4(position,1.);vW=wp.xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform vec3 topColor,horizonColor,sunDirection;uniform float night;varying vec3 vW;
   void main(){vec3 d=normalize(vW);float h=clamp(d.y*.5+.5,0.,1.);vec3 day=mix(horizonColor,topColor,pow(h,.65));
   vec3 nightC=mix(vec3(.02,.03,.08),vec3(.08,.1,.2),pow(h,.8));
   vec3 c=mix(day,nightC,night);float g=pow(max(dot(d,normalize(sunDirection)),0.),90.);c+=vec3(1.,.75,.42)*g*1.2*(1.-night*.7);
   gl_FragColor=vec4(c,1.);}`}));
 scene.add(sky);
 const n=2200,pos=new Float32Array(n*3);
 for(let i=0;i<n;i++){pos[i*3]=(Math.random()-.5)*500;pos[i*3+1]=Math.random()*30;pos[i*3+2]=(Math.random()-.5)*500}
 const dust=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(pos,3)),new THREE.PointsMaterial({color:0xe8d3a8,size:.45,transparent:true,opacity:.32,depthWrite:false}));
 scene.add(dust);
 return{sun,hemi,sky,dust,time:0,dayLength:260,storm:0,stormTimer:70};
}
export function updateEnvironment(env,dt,elapsed,pp){
 const{sun,hemi,sky,dust}=env;
 env.time+=dt;
 const cycle=(env.time%env.dayLength)/env.dayLength;
 const angle=cycle*Math.PI*2-Math.PI/2;
 const height=Math.sin(angle);
 const dayFactor=THREE.MathUtils.clamp(height*1.6+.35,0,1);
 sun.position.set(pp.x+Math.cos(angle)*260,Math.max(20,height*300+30),pp.z+Math.sin(angle)*120);
 sun.target.position.copy(pp);
 sun.intensity=2.6*dayFactor;
 hemi.intensity=.9*dayFactor+.12;
 sky.position.copy(pp);
 sky.material.uniforms.night.value=1-dayFactor;
 if(dayFactor<.25){sky.material.uniforms.topColor.value.setHex(0x0d1630);sky.material.uniforms.horizonColor.value.setHex(0x2a2238)}
 else {sky.material.uniforms.topColor.value.setHex(0x2f6fb5);sky.material.uniforms.horizonColor.value.setHex(0xe8c48c)}
 env.stormTimer-=dt;
 if(env.stormTimer<=0){env.storm=env.storm>0?0:1;env.stormTimer=env.storm?45:90}
 env.storm=THREE.MathUtils.damp(env.storm,env.storm>0?1:0,1,dt);
 sceneStorm(env,env.storm);
 dust.material.opacity=.25+env.storm*.5;
 const a=dust.geometry.attributes.position.array;
 for(let i=1;i<a.length;i+=3){a[i]+=WORLD.windStrength*.03;if(a[i]>30)a[i]=0}
 dust.geometry.attributes.position.needsUpdate=true;dust.position.set(pp.x,0,pp.z);
 return dayFactor;
}
function sceneStorm(env,s){
 if(!env.sceneRef)return;
 env.sceneRef.fog.near=THREE.MathUtils.lerp(120,25,s);
 env.sceneRef.fog.far=THREE.MathUtils.lerp(900,180,s);
}
