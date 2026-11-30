export function formatJobDuration(seconds){
 const rounded=Math.round(seconds);
 return `${Math.floor(rounded/60)} min ${rounded%60} sec`;
}
