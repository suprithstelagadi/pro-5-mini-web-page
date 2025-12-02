function page1(){
    var tl = gsap.timeline()

tl.from("nav h1,nav h4,nav button",{
    y:-30,
    opacity:0,
    delay:0.5,
    duration:0.5,
    stagger:0.3,
})

tl.from(".center-part1 h1",{
    x:-700,
    opacity:0,
    duration:0.5,
})

tl.from(".center-part1 p",{
    x:-700,
    opacity:0,
    duration:0.3,
})

tl.from (".center-part1 button",{
    opacity:0,
    duration:0.5,
    x:-500,
})

tl.from (".center-part2 img",{
    opacity:0,
    duration:1,
  },"-=1")   //means this img will run inside the specified timeline only ...but 1 sec early it will start

tl.from(".section1bottom img",{
    opacity:0,
    y:30,
    duration:0.5,
    stagger:0.3,
})

}

page1()



var tl2=gsap.timeline({
     scrollTrigger:{
        trigger:".section2",
        scroller:"body",
        start:"top 50%",
        end:"top 0",
        markers:true,
        scrub:2,
    }
})


tl2.from(".services ",{
    y:50,
    opacity:0,
    duration:1,
   
})

tl2.from(".elem.line1.left",{
    x:-500,
    opacity:0,
    duration:0.5,
},"ani")

tl2.from(".elem.line1.right",{
    x:500,
    opacity:0,
    duration:0.5,
},"ani")                     //short trick which are all need to run together just write random same name

tl2.from(".elem.line2.left",{
    x:-500,
    opacity:0,
    duration:0.5,
},"ee")

tl2.from(".elem.line2.right",{
    x:500,
    opacity:0,
    duration:0.5,
},"ee")