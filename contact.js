const sidenav = document.getElementById("sidenav")
const menuicon = document.getElementById("menuicon")
const close = document.getElementById("close")

menuicon.addEventListener("click",function(){
    sidenav.style.right = 0
})

close.addEventListener("click",function(){
    sidenav.style.right = "-50%"
})