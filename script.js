let currentCart = [];
let originalCart = [];
let cartId = 1;
let userId = null;

function fetchCart(cartId = 1) {
    fetch(`https://dummyjson.com/carts/${cartId}`)
        .then((res) => res.json())
        .then((data) => {
            currentCart = data.products;
            originalCart = [...data.products];
            cartId = data.id;
            userId = data.userId;
            displayCart(data);
            calculateTotals();
        });
}

function displayCart(cart) {
    cartInfo.innerHTML = `<h3>CartId: ${cart.id} | User: ${cart.userId}</h3>`;

    let table = `<table>
        <tr>
            <th>Image</th>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Action</th>
        </tr>`;

    cart.products.forEach((product) => {
        table += `<tr>
                    <td><img src="${product.thumbnail}" width="50"></td>
                    <td>${product.title}</td>    
                    <td>$${product.price}</td>   
                    <td>
                        <button onclick="updateQuantity(${product.id}, ${product.quantity - 1})">-</button> 
                        ${product.quantity}
                        <button onclick="updateQuantity(${product.id}, ${product.quantity + 1})">+</button> 
                    </td> 
                    <td>$${product.total.toFixed(2)}</td>
                    <td><button onclick="removeItem(${product.id})">Remove</button></td>    
                </tr>`;
    });

    table += `</table>`;
    cartItems.innerHTML = table;
}

function calculateTotals() {
    let subtotal = currentCart.reduce((sum, product) => {
        return sum + product.total;
    }, 0);

    let totalDiscount = currentCart.reduce((sum, product) => {
        return sum + (product.total - product.discountedTotal);
    }, 0);

    let finalTotal = subtotal - totalDiscount;

    totals.innerHTML = `
    <h3>Cart Summary:</h3>
    <p><b>Subtotal:</b> <span>$${subtotal.toFixed(2)}</span></p>
    <p><b>Total Discount:</b> <span>-$${totalDiscount.toFixed(2)}</span></p>
    <p><b>Final Total:</b> <span>$${finalTotal.toFixed(2)}</span></p>
    `;
}

function updateQuantity(productId, newQty) {
    if (newQty < 1) return;

    currentCart = currentCart.map((product) => {
        if (product.id === productId) {
            product.quantity = newQty;
            product.total = product.price * newQty;
            product.discountedTotal =
                product.total * (1 - product.discountPercentage / 100);
        }
        return product;
    });

    displayCart({ id: cartId, userId: userId, products: currentCart });
    calculateTotals();
}

function removeItem(productId) {
    currentCart = currentCart.filter((product) => product.id !== productId);

    displayCart({ id: cartId, userId: userId, products: currentCart });
    calculateTotals();
}

fetchCart(1);
