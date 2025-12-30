const overlay=document.getElementById("overlay")

export function overlayToggler(loading){
    if(loading){
        overlay.classList.remove("hidden")
    }else{
        overlay.classList.add("hidden");
    }
}