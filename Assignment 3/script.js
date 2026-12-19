
let cart = JSON.parse(localStorage.getItem("savyCart")) || [];
let products = [];

function saveCart() {
    localStorage.setItem("savyCart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    let count = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    document.querySelectorAll("#cart-count").forEach(function(element) {
        element.textContent = count;
    });
}

function addToCart(productId, quantity = 1) {
    productId = Number(productId);

    let product = products.find(function(item) {
        return Number(item.id) === productId;
    });

    if (!product) return;

    let cartItem = cart.find(function(item) {
        return Number(item.id) === productId;
    });

    if (cartItem) {
        cartItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    saveCart();
    alert(product.name + " added to cart!");
}

function showProducts() {
    let productList = document.getElementById("product-list");

    if (!productList) return;

    productList.innerHTML = products.map(function(product) {
        return `
            <div class="col-6 col-md-4 col-lg-3 mb-4">
                <article class="product-card">
                    <a href="product.html?id=${product.id}" class="product-card-image-link">
                        <img src="${product.image}" alt="${product.name}">
                    </a>

                    <div class="product-card-details">
                        <a href="product.html?id=${product.id}" class="product-card-name">
                            ${product.name}
                        </a>
                    </div>
                </article>
            </div>`;
    }).join("");

    let productCount = document.getElementById("product-count");

    if (productCount) {
        productCount.textContent = products.length + " UNIQUE FINDS";
    }
}

function showProductDetails() {
    let detailPage = document.getElementById("detail-page");

    if (!detailPage) return;

    let id = Number(new URLSearchParams(window.location.search).get("id"));

    let product = products.find(function(item) {
        return Number(item.id) === id;
    });

    if (!product) {
        detailPage.innerHTML = "<h2>Product not found</h2>";
        return;
    }

    document.getElementById("detail-image").src = product.image;
    document.getElementById("detail-image").alt = product.name;
    document.getElementById("detail-name").textContent = product.name;

    document.getElementById("detail-price").textContent =
        "Rs. " + product.price.toLocaleString("en-PK");

    document.getElementById("detail-description").textContent =
        product.description;

    document.getElementById("detail-add").dataset.id = product.id;

    document.title = product.name + " | Savy Thrift";
}

function showCart() {
    let cartItems = document.getElementById("cart-items");

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p>Your cart is empty.
                <a href="index.html#collection">Start shopping</a>.
            </p>
        `;

        document.getElementById("cart-total").textContent = "Total: Rs. 0";
        return;
    }

    cartItems.innerHTML = cart.map(function(item) {
        return `
            <div class="shopping-cart-item">
                <img src="${item.image}" alt="${item.name}">

                <div class="shopping-cart-item-details">
                    <h3>${item.name}</h3>

                    <p>Rs. ${item.price.toLocaleString("en-PK")}</p>

                    <label>Quantity:
                        <input
                            class="cart-quantity-input"
                            type="number"
                            min="1"
                            max="20"
                            value="${item.quantity}"
                            data-product-id="${item.id}">
                    </label>

                    <button
                        class="btn btn-danger btn-sm cart-remove-button"
                        data-id="${item.id}">
                        Remove
                    </button>
                </div>

                <strong>
                    Rs. ${(item.price * item.quantity).toLocaleString("en-PK")}
                </strong>
            </div>
        `;
    }).join("");

    let total = cart.reduce(function(sum, item) {
        return sum + item.price * item.quantity;
    }, 0);

    document.getElementById("cart-total").textContent =
        "Total: Rs. " + total.toLocaleString("en-PK");
}

document.addEventListener("click", function(event) {
    let addButton = event.target.closest(".add-to-cart-button, .product-add-to-cart");

    if (addButton) {
        let productId = Number(addButton.dataset.id);
        let quantity = 1;

        if (addButton.classList.contains("product-add-to-cart")) {
            quantity = Number(document.getElementById("quantity").value);

            if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
                alert("Please enter a quantity between 1 and 20.");
                return;
            }
        }

        addToCart(productId, quantity);
        return;
    }

    let removeButton = event.target.closest(".cart-remove-button");

    if (removeButton) {
        let productId = Number(removeButton.dataset.id);

        cart = cart.filter(function(item) {
            return Number(item.id) !== productId;
        });

        saveCart();
        showCart();
    }
});

document.addEventListener("change", function(event) {
    if (event.target.classList.contains("cart-quantity-input")) {
        let id = Number(event.target.dataset.productId);
        let quantity = Number(event.target.value);

        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
            alert("Please enter a quantity between 1 and 20.");
            showCart();
            return;
        }

        let item = cart.find(function(product) {
            return Number(product.id) === id;
        });

        if (item) {
            item.quantity = quantity;
        }

        saveCart();
        showCart();
    }
});

function validateCheckout(event) {
    event.preventDefault();

    let name = document.getElementById("customer-name").value.trim();
    let email = document.getElementById("customer-email").value.trim();
    let phone = document.getElementById("customer-phone").value.trim();
    let address = document.getElementById("customer-address").value.trim();

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let phonePattern = /^(\+92|0)?3[0-9]{9}$/;

    let valid = true;

    document.querySelectorAll(".form-error").forEach(function(error) {
        error.textContent = "";
    });

    document.getElementById("checkout-message").textContent = "";

    if (name === "") {
        document.getElementById("name-error").textContent =
            "Please enter your name.";
        valid = false;
    }

    if (!emailPattern.test(email)) {
        document.getElementById("email-error").textContent =
            "Enter a valid email address.";
        valid = false;
    }

    if (!phonePattern.test(phone)) {
        document.getElementById("phone-error").textContent =
            "Enter a valid Pakistani mobile number.";
        valid = false;
    }

    if (address === "") {
        document.getElementById("address-error").textContent =
            "Please enter your address.";
        valid = false;
    }

    if (cart.length === 0) {
        document.getElementById("checkout-message").textContent =
            "Your cart is empty.";
        valid = false;
    }

    if (valid) {
        document.getElementById("checkout-message").textContent =
            "Thank you, " + name + "! Your demo order has been submitted.";

        cart = [];

        saveCart();
        showCart();

        document.getElementById("checkout-form").reset();
    }
}

document.addEventListener("DOMContentLoaded", function() {
    updateCartCount();

    fetch("products.json")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Unable to load products.");
            }

            return response.json();
        })
        .then(function(data) {
            products = data;

            showProducts();
            showProductDetails();
            showCart();
        })
        .catch(function(error) {
            console.log("Error:", error);
        });

    let checkoutForm = document.getElementById("checkout-form");

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", validateCheckout);
    }
});
