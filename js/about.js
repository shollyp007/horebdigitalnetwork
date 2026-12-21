{
// the sun climbs as you read
const f=()=>document.documentElement.style.setProperty('--d',Math.min(1,scrollY/(innerHeight*.9)+.22).toFixed(3));
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();
}
