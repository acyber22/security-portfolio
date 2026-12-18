const mouseCircle = document.querySelector('.mouse-circle');
const mouseDot = document.querySelector('.mouse-dot');

//Mouse Circle
const mouseCircleFN = (x,y) => {
    mouseCircle.style.cssText = `top:${y}px; left:${x}px`;
    mouseDot.style.cssText = `top:${y}px; left:${x}px`;
};

document.addEventListener('mousemove', (e) => {
    let x = e.clientX
    let y = e.clientY
    mouseCircleFN(x, y);
});


//End of Mouse Circle