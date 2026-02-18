let button = document.getElementById("btn");

/*--- Mouse Event ---*/
// button.addEventListener("click", ()=>{
//     // alert("i was clicked.")
//     document.querySelector(".box").innerHTML = "<b>Yayy you were clicked</b> Enjoy your click."
// });

// button.addEventListener("dblclick", ()=>{
//     document.querySelector(".box").innerHTML = "<b>Yayy you were clicked</b> Enjoy your click."
// });

// button.addEventListener("contextmenu", ()=>{
//     alert("Don't hack us by Right click")
// });

// button.addEventListener("mouseover", ()=>{
//     alert("don't click it");
// });

/*--- Keyborad Events ---*/
document.addEventListener("keydown", (e)=>{
    console.log(e.key, e.keyCode);
});

// document.addEventListener("keyup", ()=>{
//     console.log("where are you");
// });

// window.addEventListener("load", ()=>{
//     alert("page laoded successfully")
// });




