let cart = [];
let total = 0;

function addToCart(name, price){

    cart.push({
        name,
        price
    });

    total += price;

    displayCart();
}

function removeItem(index){

    total -= cart[index].price;

    cart.splice(index,1);

    displayCart();
}

function displayCart(){

    let cartItems =
        document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach((item,index)=>{

        cartItems.innerHTML += `
        <li>
            ${item.name}
            - ₹${item.price}

            <button
            onclick="removeItem(${index})">
            Delete
            </button>
        </li>
        <br>
        `;
    });

    document.getElementById("total")
    .innerText = total;
}