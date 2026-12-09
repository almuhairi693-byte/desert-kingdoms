import { QUALITY } from '../config.js';
export class QualitySystem{
 constructor(r,s,c){this.renderer=r;this.scene=s;this.camera=c;this.current='medium'}
 detect(){const m=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);const cores=navigator.hardwareConcurrency||4;if(m)return cores>=6?'medium':'low';return cores>=8?'high':'medium'}
 apply(name){if(!QUALITY[name])name='medium';this.current=name;const q=QUALITY[name];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,q.pixelRatio));this.renderer.shadowMap.enabled=true;this.camera.far=q.viewDistance*1.6;this.camera.updateProjectionMatrix();if(this.scene.fog)this.scene.fog.far=q.viewDistance;return q}
}
