/* products = [
    {
    image : "images/products/athletic-cotton-socks-6-pairs.jpg",
    name : "Black and Gray Athletic Cotton Socks - 6 Pairs",
    price : 1099,
    rating : {
        stars : 4.5,
        numbers : 87,
    }
    },

    {
    image : "images/products/intermediate-composite-basketball.jpg",
    name : "Intermediate Size Basketball",
    price : 2095,
    rating : {
        stars : 4.0,
        numbers : 127,
    }
    },

     {
    image : "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
    name : "Adults Plain Cotton T-Shirt - 2 Pack",
    price : 799,
    rating : {
        stars : 4.5,
        numbers : 56,
    }
    },
] */

 const html2 = products.map((product) => {
    return `
    <div class = "product-container">

        <div class="product-image-container">
            <img class="product-image" 
                src="${product.image}"
                alt="${product.name}">    
        </div>

        <div class="product-name limit-text-to-2-lines">
            ${product.name}
        </div>

        <div class="product-rating-container">
            <img class="product-rating-stars"
                src="images/ratings/rating-${product.rating.stars * 10}.png">
            
            <div class="product-rating-count link-primary">
                ${product.rating.count}
            </div>
        </div>

        <div class="product-price">
            MYR ${(product.priceCents / 100).toFixed(2)}
        </div>

        <div class="product-quantity-container">
            <select class="data-quantity-selector">
                <option selected value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
            </select>
        </div>

        <div class="product-spacer"></div>

        <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
        </div>

        <button class="add-to-cart-button button-primary js-add-to-cart"
            data-product-id ="${product.id}"
            data-product-name ="${product.name}">
            Add to Cart
        </button>

    </div>


    `
}).join("");


let product_container = document.querySelector(".products-grid");

 product_container.innerHTML = html2;




 
 document.querySelectorAll(".js-add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
        let productID = button.dataset.productId;
        let productName = button.dataset.productName;

        let found = false;
        let quantitytotal = 0;
        let productContainer = button.closest(".product-container");
        let quantityselector = Number(productContainer.querySelector(".data-quantity-selector").value);


        // hi im the other one!
        cart.forEach((item) => {
            if (productID === item.id) {
                item.quantity += Number(quantityselector);
                found = true;
                
            }
            
        });

        /* //same shit like the other one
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

        for (let i = 0 ; i < cart.length ; i++) {
            quantitytotal += cart[i].quantity ;
            
        }

        console.log(cart);
        console.log(quantitytotal);

        document.querySelector(".cart-quantity").innerHTML = quantitytotal;
    })
 })


