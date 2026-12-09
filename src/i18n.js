export const LANG={
 ar:{play:'ابدأ اللعب',cont:'متابعة',captured:'تم رفع الراية',victory:'المملكة تحت راية آل بومهير',saved:'تم حفظ التقدم'},
 en:{play:'Play',cont:'Continue',captured:'Banner raised',victory:'The Kingdom Under Al Bu Muhair',saved:'Progress saved'}
};
export let currentLang='ar';
export function setLang(l){currentLang=l}
export function t(key){return (LANG[currentLang]&&LANG[currentLang][key])||LANG.ar[key]||key}
