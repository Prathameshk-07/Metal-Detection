var items=[["abstract","Abstract"],["ch1","1 Introduction"],["ch2","2 Overview"],["ch3","3 Hardware"],["ch4","4 Circuit"],["ch5","5 Software"],["ch6","6 Firebase"],["ch7","7 Enclosure"],["ch8","8 Assembly"],["ch9","9 Testing"],["ch10","10 Limitations"],["ch11","11 Conclusion"],["refs","References"]];
var m=document.getElementById("menu"),s=document.getElementById("side");
items.forEach(function(i){["a","b"].forEach(function(k){var a=document.createElement("a");a.href="#"+i[0];a.textContent=i[1];a.dataset.id=i[0];(k=="a"?m:s).appendChild(a);});});
var links=document.querySelectorAll("[data-id]");
function mark(id){links.forEach(function(a){var on=a.dataset.id==id;a.classList.toggle("on",on);if(on&&a.parentNode==m&&m.scrollWidth>m.clientWidth){try{m.scrollTo({left:a.offsetLeft-16,behavior:"smooth"});}catch(e){}}});}
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)mark(e.target.id);});},{rootMargin:"-30% 0px -60% 0px"});
document.querySelectorAll("section[id]").forEach(function(x){io.observe(x);});}

var pg=document.getElementById("pg"),up=document.getElementById("up");
function sc(){var d=document.documentElement,mx=d.scrollHeight-d.clientHeight,y=window.scrollY||d.scrollTop;pg.style.width=(mx>0?Math.min(100,y/mx*100):0)+"%";up.classList.toggle("on",y>600);}
window.addEventListener("scroll",sc,{passive:true});sc();
up.onclick=function(){window.scrollTo({top:0,behavior:"smooth"});};
var R=document.documentElement;
try{var sv=localStorage.getItem("theme");if(sv)R.dataset.theme=sv;}catch(e){}
document.getElementById("tg").onclick=function(){var dark=R.dataset.theme?R.dataset.theme=="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;var nx=dark?"light":"dark";R.dataset.theme=nx;try{localStorage.setItem("theme",nx);}catch(e){}};
if("IntersectionObserver" in window){var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ro.unobserve(e.target);}});},{threshold:.05});
document.querySelectorAll("section").forEach(function(x){x.classList.add("rv");ro.observe(x);});}
