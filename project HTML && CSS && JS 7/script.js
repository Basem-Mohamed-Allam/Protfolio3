let star =document.getElementById('stars');
let moon =document.getElementById('moon');
let mountains3 =document.getElementById('mountains3');
let mountains4 =document.getElementById('mountains4');
let river =document.getElementById('river');
let mountains7 =document.getElementById('mountains7');
let boat =document.getElementById('boat');
let text_moon = document.querySelector(".text_moon");

onscroll=function scroll(){
    let value = scrollY;
    star.style.left=value+'px';
    moon.style.top=value * 3+'px';
    mountains3.style.top=value * 2+'px';
    mountains4.style.top=value * 1.5+'px';
    river.style.top=value +'px';
    boat.style.top=value +'px';
    boat.style.left=value *3+'px';
    text_moon.style.fontSize=value +'px';
    if(scrollY >=72){
        text_moon.style.fontSize=72 +'px';
        text_moon.style.position='fixed';
        if(scrollY >=420){
            text_moon.style.display='none';
        }else{
            text_moon.style.display='block';
        }
    }
    if(scrollY>=127){
        this.document.querySelector(".main").style.background=" linear-gradient(to bottom, rgb(57, 110, 190), rgba(81, 81, 193, 0.72))";

    }else{
        this.document.querySelector(".main").style.background=" linear-gradient(to bottom, rgb(84, 17, 102), rgb(19, 19, 81))";

    }
}