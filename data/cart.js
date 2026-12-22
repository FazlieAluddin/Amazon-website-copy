let cart = [] ;

export function iftheitemwarethesame(button) {

    let found = false; 
    let productID = button.dataset.productId;
    let productName = button.dataset.productName;
    let productContainer = button.closest(".product-container");
    let quantityselector = Number(productContainer.querySelector(".data-quantity-selector").value);
    

  // hi im the other one!
        cart.forEach((item) => {
           
            if (productID === item.id) {
                item.quantity += Number(quantityselector);
                found = true;
                
            }
            
        });

        /* //same stuff like the other one
        for (let i = 0 ; i < cart.length ; i++){
            if (cart[i].name === productName) {
                found = true;
                cart[i].quantity += Number(quantityselector) ;
                break;
            }
        }
        */

        if (!found) {
            cart.push({
                id : productID ,
                name : productName ,
                quantity : quantityselector 
            })
        }  
}

export function showingtotalquantity() {

    let quantitytotal = 0;

    for (let i = 0 ; i < cart.length ; i++) {
            quantitytotal += cart[i].quantity ;
            
        }

        console.log(cart);
        console.log(quantitytotal);

        document.querySelector(".cart-quantity").innerHTML = quantitytotal;
}

export function addedbuttonappear(productContainer) {
    let addedicon = productContainer.querySelector(".added-to-cart");
    clearTimeout(addedicon.timer);
    addedicon.style.opacity = 1;
    
    addedicon.timer = setTimeout(()=>{addedicon.style.opacity = 0},1500)
}