const KEY='desert_kingdoms_save_v1';
export function saveGame(state){
 try{localStorage.setItem(KEY,JSON.stringify({...state,date:Date.now()}));return true}catch(e){return false}
}
export function loadGame(){
 try{const raw=localStorage.getItem(KEY);return raw?JSON.parse(raw):null}catch(e){return null}
}
export function hasSave(){return !!localStorage.getItem(KEY)}
