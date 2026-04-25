const walkLoop = gsap.to("path", {
x: -500,
ease: "steps(5)",
repeat: -1
});
const colorLoop = gsap.to("path", {
duration: 12,
fill: (i) => (i == 0 ? "hsl(360,100%,50%)" : "none"),
stroke: (i) => (i == 0 ? "none" : "hsl(360,100%,50%)"),
repeat: -1
});