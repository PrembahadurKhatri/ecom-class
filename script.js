 let cartCount=0;
 const cartCountEl=document.getElementById("cardCount");
 document.querySelectorAll(".product-container .card button ") .forEach(button => {
    button.addEventListener("click",()=>{
        let age=prompt("enter your age");
        if (age>=18){
         cartCount++;
        cartCountEl.textContent=cartCount;   
        }
        else{
            alert("you are not eligible to buy items")
        }
    })
    
 });
