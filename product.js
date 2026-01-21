const sidenav = document.getElementById("sidenav")
const menuicon = document.getElementById("menuicon")
const close = document.getElementById("close")
menuicon.addEventListener("click",function(){
    sidenav.style.right = 0
})

close.addEventListener("click",function(){
    sidenav.style.right = "-50%"
})


const product = document.getElementById("product")
const search = document.getElementById("search")
 const productList = product.querySelectorAll("div")

search.addEventListener("keyup",function(){
    let entervalue = event.target.value.toUpperCase()
     
    for(count=0;count<productList.length;count++){
       let productname = productList[count].querySelector("p").textContent
       
        if(productname.toUpperCase().indexOf(entervalue)<0){
productList[count].style.display = "none"
        }

        else{
            productList[count].style.display = "block"
        }
    }
})