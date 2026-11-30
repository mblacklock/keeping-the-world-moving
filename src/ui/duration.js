export function formatJobDuration(seconds){
 const rounded=Math.round(seconds);
 return `${Math.floor(rounded/60)} min ${rounded%60} sec`;
}

export function formatJobClock(seconds,done){
 const wholeSeconds=done?Math.round(seconds):Math.floor(seconds);
 const minutes=String(Math.floor(wholeSeconds/60)).padStart(2,'0');
 const remainder=String(wholeSeconds%60).padStart(2,'0');
 return `${minutes}:${remainder}`;
}
