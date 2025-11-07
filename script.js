var v = gsap.timeline()

v.from("#nav h3" ,{
    y: -50,
    opacity:0,
    delay:0.5,
    duration:1,
    stagger:0.1
})

v.from("#main h1", {
    x:-500,
    opacity:0,
    duration:0.8,
    stagger:0.2
})

v.from("img", {
    x:100,
    rotate:45,
    opacity:0,
    duration:0.8,
    stagger:0.5
})