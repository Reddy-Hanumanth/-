// import LocomotiveScroll from 'locomotive-scroll';
// using for smooth scrolling
const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),     //el means element which is for acces dairectly to main div or parent element
    smooth: true
});



function firstpageAnim(){
    var tl = gsap.timeline();   //creates an animation timeline a powerful sequencing tool for managing and controlling multiple animations as a single unit
    tl.from("#nav",{
        y: '-10',
        opacity: 0,
        duration: 1.5,
        ease: Expo.easeInOut
    })
        .to(".boundingelem",{
        y: '0',
        // duration: 
        ease: Expo.easeInOut,
        stagger:.2,
        delay:-1
    })
    .from("#herofooter",{
        y: '-10',
        opacity: 0,
        duration: 1.5,
        ease: Expo.easeInOut,
        delay:-1
    })
}
firstpageAnim()

function circlemousefollower(xscale,yscale){
    window.addEventListener("mousemove",function(details){
        document.querySelector('#minicircle').style.transform = `translate(${details.clientX}px,${details.clientY}px) scale(${xscale},${yscale})`
    })
}
circlemousefollower()

function circlechaptakaro(){
    //dsfine scale value
    var xscale = 1;
    var yscale = 1;

    var yprev = 0;
    var xprev = 0;
    window.addEventListener("mousemove", function(details){
        // var xdiff = detailes.clientX - xprev;  //we defining dairectlly on scaling part
        xprev = details.clientX;
        // var ydiff = detailes.clientY - yprev;    //we defining dairectlly on scaling part
        yprev = detailes.clientY;

        xscale = gsap.utils.clamp(.8,12, details.clientX - xprev) // insted of giving variable we using dairectly
        yscale = gsap.utils.clamp(.8,12, details.clientY - yprev) // gsap.utils.clamp() is a utility function that restricts a number to be within a specific range.
        

        circlemousefollower(xscale, yscale) // we sending xscale and yscale value to circlemosefollower function
        
        timeout = setTimeout(function(){
            document.querySelector('#minicircle').style.transform = `translate(${details.clientX}px,${details.clientY}px) scale(1,1)` // this function is for like we stop the mouse some times the boll is lokking skuees for few milisecond thats we using this to stop that using clear timeout  (back to its 1 and 1 form)
        },100)
        clearTimeout(timeout);
    })
}
circlechaptakaro()

document.querySelectorAll(".elem").forEach(function(element){ //element = elem

    var rotate = 0;
    var diffrentroot = 0;
    element.addEventListener("mouseleave", function(details){
        gsap.to(element.querySelector("img"),{
            opacity: 0,
            ease: Power3,
        })
    })
    element.addEventListener("mousemove", function(details){
        // console.log(detailes.clientX, detailes.clientY);
        var diffrent = details.clientY - element.getBoundingClientRect().top;      //The getBoundingClientRect() method in JavaScript returns a DOMRect object that provides the size and position of an HTML element relative to the viewport (the browser's visible area). 
         diffrentroot = details.clientX - rotate;
         rotate = details.clientX;
        
        const diffX = details.clientX - diffrent.left;
        const diffY = details.clientY - diffrent.top;      
        gsap.to(element.querySelector("img"),{
            opacity: 1,
            ease: Power1,
            top: diffrent,
            left: details.clientX,
            x: diffX,
            y: diffY,
            rotate:gsap.utils.clamp(-20,20, diffrentroot*0.8)
        })
    })
})
