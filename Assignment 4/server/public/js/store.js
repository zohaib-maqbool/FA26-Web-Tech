let products = [];

function readCart() {
    try {
        return JSON.parse(localStorage.getItem("savyCart")) || [];
    } catch (error) {
        return [];
    }
}

let cart = readCart();

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[character];
    });
}

function formatPrice(price) {
    return "Rs. " + Number(price).toLocaleString("en-PK");
}

function saveCart() {
    localStorage.setItem("savyCart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const count = cart.reduce(function (total, item) {
        return total + Number(item.quantity);
    }, 0);

    document.querySelectorAll("#cart-count").forEach(function (element) {
        element.textContent = count;
    });
}

function migrateOldCart() {
    cart = cart.map(function (item) {
        if (item.productId) {
            return {
                productId: String(item.productId),
                quantity: Number(item.quantity) || 1
            };
        }

        const oldProduct = products.find(function (product) {
            return Number(product.legacyId) === Number(item.id);
        });

        if (oldProduct) {
            return {
                productId: String(oldProduct._id),
                quantity: Number(item.quantity) || 1
            };
        }

        return null;
    }).filter(function (item) {
        return item && Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 20;
    });

    saveCart();
}

async function loadProducts() {
    const message = document.getElementById("product-message");

    if (message) {
        message.textContent = "Loading products from the database...";
    }

    try {
        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error("The products API returned an error.");
        }

        products = await response.json();

        migrateOldCart();
        showProducts();
        showCart();

        if (message) {
            message.textContent = "";
        }
    } catch (error) {
        if (message) {
            message.textContent = "Products could not load. Make sure the Express server and MongoDB are running.";
        }

        console.error("Product API error:", error);
    }
}

function showProducts() {
    const productList = document.getElementById("product-list");

    if (!productList) return;

    productList.innerHTML = products.map(function (product) {
        const id = escapeHtml(product._id);
        const name = escapeHtml(product.name);
        const image = escapeHtml(product.image);
        const description = escapeHtml(product.description);

        return `
            <div class="col-6 col-md-4 col-lg-3 mb-4">
                <article class="product-card">
                    <a href="/product?id=${id}" class="product-card-image-link">
                        <img src="${image}" alt="${name}" loading="lazy">
                    </a>
                    <div class="product-card-details">
                        <span class="product-card-label">PRE-LOVED / CURATED FIND</span>
                        <a href="/product?id=${id}" class="product-card-name">${name}</a>
                        <p class="product-card-price">${formatPrice(product.price)}</p>
                        <p class="product-card-description">${description}</p>
                        <button class="add-to-cart-button" type="button" data-id="${id}">ADD TO CART +</button>
                    </div>
                </article>
            </div>`;
    }).join("");

    const productCount = document.getElementById("product-count");

    if (productCount) {
        productCount.textContent = products.length + " UNIQUE FINDS";
    }
}

async function loadProductDetails() {
    const detailPage = document.getElementById("detail-page");

    if (!detailPage) return;

    const productId = new URLSearchParams(window.location.search).get("id");
    const message = document.getElementById("detail-message");

    if (!productId) {
        if (message) {
            message.textContent = "No product was selected. Return to the collection and choose a product.";
        }

        return;
    }

    try {
        const response = await fetch("/api/products/" + encodeURIComponent(productId));

        if (!response.ok) {
            const errorResult = await response.json();
            throw new Error(errorResult.message || "Product not found.");
        }

        const product = await response.json();

        document.getElementById("detail-image").src = product.image;
        document.getElementById("detail-image").alt = product.name;
        document.getElementById("detail-name").textContent = product.name;
        document.getElementById("detail-price").textContent = formatPrice(product.price);
        document.getElementById("detail-description").textContent = product.description;
        document.getElementById("detail-add").dataset.id = product._id;

        document.title = product.name + " | Savy Thrift";

        if (message) {
            message.textContent = "";
        }
    } catch (error) {
        if (message) {
            message.textContent = error.message;
        }
    }
}

function addToCart(productId, quantity) {
    const cleanQuantity = Number(quantity);

    if (!Number.isInteger(cleanQuantity) || cleanQuantity < 1 || cleanQuantity > 20) {
        alert("Please enter a quantity between 1 and 20.");
        return;
    }

    const existingItem = cart.find(function (item) {
        return String(item.productId) === String(productId);
    });

    if (existingItem) {
        existingItem.quantity += cleanQuantity;

        if (existingItem.quantity > 20) {
            existingItem.quantity = 20;
            alert("The maximum quantity for one product is 20.");
        }
    } else {
        cart.push({
            productId: String(productId),
            quantity: cleanQuantity
        });
    }

    saveCart();
    alert("Product added to your cart.");
}

function showCart() {
    const cartItems = document.getElementById("cart-items");

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty. <a href="/#collection">Start shopping</a>.</p>';
        document.getElementById("cart-total").textContent = "Total: Rs. 0";
        return;
    }

    const visibleItems = cart.map(function (cartItem) {
        const product = products.find(function (item) {
            return String(item._id) === String(cartItem.productId);
        });

        return {
            cartItem: cartItem,
            product: product
        };
    }).filter(function (entry) {
        return Boolean(entry.product);
    });

    if (visibleItems.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty. <a href="/#collection">Start shopping</a>.</p>';
        document.getElementById("cart-total").textContent = "Total: Rs. 0";
        return;
    }

    cartItems.innerHTML = visibleItems.map(function (entry) {
        const item = entry.cartItem;
        const product = entry.product;

        const safeId = escapeHtml(product._id);
        const safeName = escapeHtml(product.name);
        const safeImage = escapeHtml(product.image);

        return `
            <div class="shopping-cart-item">
                <img src="${safeImage}" alt="${safeName}">
                <div class="shopping-cart-item-details">
                    <h3>${safeName}</h3>
                    <p>${formatPrice(product.price)}</p>
                    <label>Quantity:
                        <input class="cart-quantity-input" type="number" min="1" max="20" value="${item.quantity}" data-product-id="${safeId}">
                    </label>
                    <button class="cart-remove-button" type="button" data-id="${safeId}">Remove</button>
                </div>
                <strong>${formatPrice(product.price * item.quantity)}</strong>
            </div>`;
    }).join("");

    const total = visibleItems.reduce(function (sum, entry) {
        return sum + entry.product.price * entry.cartItem.quantity;
    }, 0);

    document.getElementById("cart-total").textContent = "Total: " + formatPrice(total);
}

async function submitOrder(event) {
    event.preventDefault();

    const message = document.getElementById("cart-message");

    const name = document.getElementById("customer-name").value.trim();
    const email = document.getElementById("customer-email").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^(\+92|0)?3[0-9]{9}$/;

    document.querySelectorAll(".form-error").forEach(function (error) {
        error.textContent = "";
    });

    let formIsValid = true;

    if (!name) {
        document.getElementById("name-error").textContent = "Please enter your full name.";
        formIsValid = false;
    }

    if (!emailPattern.test(email)) {
        document.getElementById("email-error").textContent = "Enter a valid email address.";
        formIsValid = false;
    }

    if (!phonePattern.test(phone)) {
        document.getElementById("phone-error").textContent = "Enter a valid Pakistani mobile number.";
        formIsValid = false;
    }

    if (!address) {
        document.getElementById("address-error").textContent = "Please enter your delivery address.";
        formIsValid = false;
    }

    if (cart.length === 0) {
        message.textContent = "Your cart is empty.";
        message.className = "status-message error";
        formIsValid = false;
    }

    if (!formIsValid) return;

    const token = localStorage.getItem("savyToken");

    if (!token) {
        window.location.href = "/login?next=%2Fcart";
        return;
    }

    message.textContent = "Placing your order...";
    message.className = "status-message";

    try {
        const response = await fetch("/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                items: cart.map(function (item) {
                    return {
                        productId: item.productId,
                        quantity: item.quantity
                    };
                }),
                shippingAddress: {
                    name: name,
                    email: email,
                    phone: phone,
                    address: address
                }
            })
        });

        const result = await response.json();

        if (response.status === 401) {
            localStorage.removeItem("savyToken");
            localStorage.removeItem("savyUser");
            window.location.href = "/login?next=%2Fcart";
            return;
        }

        if (!response.ok) {
            message.textContent = result.message || "The order could not be placed.";
            message.className = "status-message error";
            return;
        }

        cart = [];
        saveCart();
        showCart();

        message.textContent = "Order placed! Order ID: " + result.order.id + " | Total: " + formatPrice(result.order.totalAmount);
        message.className = "status-message success";

        document.getElementById("checkout-form").reset();
    } catch (error) {
        message.textContent = "Could not contact the server. Please try again.";
        message.className = "status-message error";

        console.error("Order API error:", error);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();

    if (document.getElementById("product-list") || document.getElementById("cart-items")) {
        loadProducts();
    }

    if (document.getElementById("detail-page")) {
        loadProductDetails();
    }

    const checkoutForm = document.getElementById("checkout-form");

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", submitOrder);
    }

    document.addEventListener("click", function (event) {
        const addButton = event.target.closest(".add-to-cart-button, .product-add-to-cart");

        if (addButton) {
            const productId = addButton.dataset.id;
            let quantity = 1;

            if (addButton.classList.contains("product-add-to-cart")) {
                quantity = Number(document.getElementById("quantity").value);
            }

            addToCart(productId, quantity);
            return;
        }

        const removeButton = event.target.closest(".cart-remove-button");

        if (removeButton) {
            const productId = removeButton.dataset.id;

            cart = cart.filter(function (item) {
                return String(item.productId) !== String(productId);
            });

            saveCart();
            showCart();
        }
    });

    document.addEventListener("change", function (event) {
        if (!event.target.classList.contains("cart-quantity-input")) return;

        const productId = event.target.dataset.productId;
        const quantity = Number(event.target.value);

        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
            alert("Please enter a quantity between 1 and 20.");
            showCart();
            return;
        }

        const cartItem = cart.find(function (item) {
            return String(item.productId) === String(productId);
        });

        if (cartItem) {
            cartItem.quantity = quantity;
        }

        saveCart();
        showCart();
    });
});
