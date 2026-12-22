import { iftheitemwarethesame,showingtotalquantity,addedbuttonappear} from "../data/cart.js";
import {products} from "../data/products.js"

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
        let productContainer = button.closest(".product-container");
        
       iftheitemwarethesame(button,productContainer);
       showingtotalquantity();
       addedbuttonappear(productContainer);
 
    })
 })


