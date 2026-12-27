// Keep the products returned by the API in memory while this page is open.
let products = [];

// Read the old or current cart from local storage without crashing on bad JSON.
function readCart() {
    // Try to parse the cart that was saved by this browser.
    try {
        return JSON.parse(localStorage.getItem("savyCart")) || [];
    } catch (error) {
        // Start with an empty cart if the saved value cannot be parsed.
        return [];
    }
}

// Keep the cart in memory so add, remove, and quantity actions are immediate.
let cart = readCart();

// Convert text into safe HTML characters before placing database values in markup.
function escapeHtml(value) {
    // Replace special characters that could otherwise be treated as HTML markup.
    return String(value).replace(/[&<>"']/g, function (character) {
        // Return the safe text version of the matched character.
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[character];
    });
}

// Format a price in Pakistani rupees using the same style as Assignment 3.
function formatPrice(price) {
    // Add thousands separators and show the local currency prefix.
    return "Rs. " + Number(price).toLocaleString("en-PK");
}

// Save cart changes and refresh the visible cart count in the header.
function saveCart() {
    // Store only product IDs and quantities instead of trusting saved prices.
    localStorage.setItem("savyCart", JSON.stringify(cart));
    // Refresh every cart count displayed in the current page header.
    updateCartCount();
}

// Calculate and display the total quantity of products currently in the cart.
function updateCartCount() {
    // Add the quantity of every cart line using the array reduce method.
    const count = cart.reduce(function (total, item) {
        return total + Number(item.quantity);
    }, 0);
    // Update all elements that use the shared cart-count ID.
    document.querySelectorAll("#cart-count").forEach(function (element) {
        element.textContent = count;
    });
}

// Convert old Assignment 3 cart entries into the new MongoDB ID format.
function migrateOldCart() {
    // Convert each saved cart item to the current productId and quantity format.
    cart = cart.map(function (item) {
        // Keep the current productId when this item was already saved by Assignment 4.
        if (item.productId) return { productId: String(item.productId), quantity: Number(item.quantity) || 1 };
        // Find the product using the numeric ID that Assignment 3 stored.
        const oldProduct = products.find(function (product) {
            return Number(product.legacyId) === Number(item.id);
        });
        // Keep the old item only when its product still exists in the database.
        if (oldProduct) return { productId: String(oldProduct._id), quantity: Number(item.quantity) || 1 };
        // Return null for items that cannot be matched to a database product.
        return null;
    }).filter(function (item) {
        // Remove unmatched items and quantities outside the allowed range.
        return item && Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 20;
    });
    // Save the migrated cart so this conversion is not needed on every visit.
    saveCart();
}

// Request the product list from the Express API and render the homepage cards.
async function loadProducts() {
    // Find the message area that explains product loading or API errors.
    const message = document.getElementById("product-message");
    // Show a loading message when the current page includes this area.
    if (message) message.textContent = "Loading products from the database...";
    try {
        // Ask the backend for all products stored in MongoDB.
        const response = await fetch("/api/products");
        // Stop when the server returns an HTTP error status.
        if (!response.ok) throw new Error("The products API returned an error.");
        // Convert the JSON response body into a product array.
        products = await response.json();
        // Convert old Assignment 3 cart items after the products are available.
        migrateOldCart();
        // Draw product cards when the homepage product list exists.
        showProducts();
        // Draw the cart when the cart page exists.
        showCart();
        // Clear the loading message after successful loading.
        if (message) message.textContent = "";
    } catch (error) {
        // Show a clear message when the API cannot be reached.
        if (message) message.textContent = "Products could not load. Make sure the Express server and MongoDB are running.";
        // Keep the technical error in the browser console for debugging.
        console.error("Product API error:", error);
    }
}

// Build and display the product grid using the data returned by MongoDB.
function showProducts() {
    // Find the empty HTML container for the product cards.
    const productList = document.getElementById("product-list");
    // Stop when this page does not include a product grid.
    if (!productList) return;
    // Create one product card for every product returned by the API.
    productList.innerHTML = products.map(function (product) {
        // Escape all text fields before inserting them into HTML.
        const id = escapeHtml(product._id);
        const name = escapeHtml(product.name);
        const image = escapeHtml(product.image);
        const description = escapeHtml(product.description);
        // Return the Bootstrap card markup for this product.
        return `
            <div class="col-6 col-md-4 col-lg-3 mb-4">
                <article class="product-card">
                    <a href="product.html?id=${id}" class="product-card-image-link">
                        <img src="${image}" alt="${name}" loading="lazy">
                    </a>
                    <div class="product-card-details">
                        <span class="product-card-label">PRE-LOVED / CURATED FIND</span>
                        <a href="product.html?id=${id}" class="product-card-name">${name}</a>
                        <p class="product-card-price">${formatPrice(product.price)}</p>
                        <p class="product-card-description">${description}</p>
                        <button class="add-to-cart-button" type="button" data-id="${id}">ADD TO CART +</button>
                    </div>
                </article>
            </div>`;
    }).join("");
    // Find the product count label on the homepage.
    const productCount = document.getElementById("product-count");
    // Update the label when it exists.
    if (productCount) productCount.textContent = products.length + " UNIQUE FINDS";
}

// Request one product using the ID in the product detail page URL.
async function loadProductDetails() {
    // Find the product detail page container.
    const detailPage = document.getElementById("detail-page");
    // Stop when the current page is not the product detail page.
    if (!detailPage) return;
    // Read the product ID from the URL query string.
    const productId = new URLSearchParams(window.location.search).get("id");
    // Find the message area used for product loading feedback.
    const message = document.getElementById("detail-message");
    // Show a helpful message when no product ID was supplied.
    if (!productId) {
        if (message) message.textContent = "No product was selected. Return to the collection and choose a product.";
        return;
    }
    try {
        // Request this exact product from the single-product REST endpoint.
        const response = await fetch("/api/products/" + encodeURIComponent(productId));
        // Show an error if the requested product does not exist or the server failed.
        if (!response.ok) {
            const errorResult = await response.json();
            throw new Error(errorResult.message || "Product not found.");
        }
        // Convert the response into one product object.
        const product = await response.json();
        // Insert the product image and its accessible alternative text.
        document.getElementById("detail-image").src = product.image;
        document.getElementById("detail-image").alt = product.name;
        // Insert the product name as safe plain text.
        document.getElementById("detail-name").textContent = product.name;
        // Insert the formatted price from the database.
        document.getElementById("detail-price").textContent = formatPrice(product.price);
        // Insert the product description as safe plain text.
        document.getElementById("detail-description").textContent = product.description;
        // Store the database ID on the add-to-cart button.
        document.getElementById("detail-add").dataset.id = product._id;
        // Update the browser tab using the selected product name.
        document.title = product.name + " | Savy Thrift";
        // Clear the loading message after the product is displayed.
        if (message) message.textContent = "";
    } catch (error) {
        // Display the product error in the visible page.
        if (message) message.textContent = error.message;
    }
}

// Add one or more units of a database product to the browser's cart.
function addToCart(productId, quantity) {
    // Convert the requested quantity into a number.
    const cleanQuantity = Number(quantity);
    // Reject empty, fractional, too small, or too large quantities.
    if (!Number.isInteger(cleanQuantity) || cleanQuantity < 1 || cleanQuantity > 20) {
        alert("Please enter a quantity between 1 and 20.");
        return;
    }
    // Find an existing cart line for this same product ID.
    const existingItem = cart.find(function (item) {
        return String(item.productId) === String(productId);
    });
    // Increase the quantity when the product is already in the cart.
    if (existingItem) {
        existingItem.quantity += cleanQuantity;
        // Remove the item instead of allowing a quantity above twenty.
        if (existingItem.quantity > 20) {
            existingItem.quantity = 20;
            alert("The maximum quantity for one product is 20.");
        }
    } else {
        // Add a new cart line with only the database ID and requested quantity.
        cart.push({ productId: String(productId), quantity: cleanQuantity });
    }
    // Save the updated cart and refresh the header count.
    saveCart();
    // Show a simple confirmation to the shopper.
    alert("Product added to your cart.");
}

// Draw cart items and calculate the cart total using the loaded database products.
function showCart() {
    // Find the element where the cart lines should appear.
    const cartItems = document.getElementById("cart-items");
    // Stop when the current page is not cart.html.
    if (!cartItems) return;
    // Display a message when the cart contains no products.
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty. <a href="index.html#collection">Start shopping</a>.</p>';
        // Set the total to zero when no cart items exist.
        document.getElementById("cart-total").textContent = "Total: Rs. 0";
        return;
    }
    // Find each cart product in the data already loaded from MongoDB.
    const visibleItems = cart.map(function (cartItem) {
        // Match the cart's productId to the database product document.
        const product = products.find(function (item) {
            return String(item._id) === String(cartItem.productId);
        });
        // Return both objects so rendering can use the database name and price.
        return { cartItem: cartItem, product: product };
    }).filter(function (entry) {
        // Ignore cart rows when the related product is no longer available.
        return Boolean(entry.product);
    });
    // Show an empty message when none of the saved products are available.
    if (visibleItems.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty. <a href="index.html#collection">Start shopping</a>.</p>';
        document.getElementById("cart-total").textContent = "Total: Rs. 0";
        return;
    }
    // Build the cart HTML using escaped text and prices from the database.
    cartItems.innerHTML = visibleItems.map(function (entry) {
        // Keep convenient names for the current cart line and product.
        const item = entry.cartItem;
        const product = entry.product;
        // Escape product text and IDs before inserting them into the page.
        const safeId = escapeHtml(product._id);
        const safeName = escapeHtml(product.name);
        const safeImage = escapeHtml(product.image);
        // Return one cart row with quantity controls and a remove button.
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
    // Calculate the full cart total using database prices and saved quantities.
    const total = visibleItems.reduce(function (sum, entry) {
        return sum + entry.product.price * entry.cartItem.quantity;
    }, 0);
    // Display the formatted total underneath the cart.
    document.getElementById("cart-total").textContent = "Total: " + formatPrice(total);
}

// Validate the checkout form and submit the current cart to the protected API.
async function submitOrder(event) {
    // Stop the browser from submitting the form as a normal page request.
    event.preventDefault();
    // Find the message element used to display checkout feedback.
    const message = document.getElementById("cart-message");
    // Read and clean the delivery details entered by the customer.
    const name = document.getElementById("customer-name").value.trim();
    const email = document.getElementById("customer-email").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();
    // Create simple regular expressions for email and Pakistani mobile numbers.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^(\+92|0)?3[0-9]{9}$/;
    // Clear previous validation messages before checking the fields again.
    document.querySelectorAll(".form-error").forEach(function (error) {
        error.textContent = "";
    });
    // Track whether all checkout fields are valid.
    let formIsValid = true;
    // Show an error when the name field is empty.
    if (!name) {
        document.getElementById("name-error").textContent = "Please enter your full name.";
        formIsValid = false;
    }
    // Show an error when the email does not match the expected format.
    if (!emailPattern.test(email)) {
        document.getElementById("email-error").textContent = "Enter a valid email address.";
        formIsValid = false;
    }
    // Show an error when the phone number is not a supported Pakistani mobile format.
    if (!phonePattern.test(phone)) {
        document.getElementById("phone-error").textContent = "Enter a valid Pakistani mobile number.";
        formIsValid = false;
    }
    // Show an error when the delivery address is empty.
    if (!address) {
        document.getElementById("address-error").textContent = "Please enter your delivery address.";
        formIsValid = false;
    }
    // Stop checkout when the cart does not contain any products.
    if (cart.length === 0) {
        message.textContent = "Your cart is empty.";
        message.className = "status-message error";
        formIsValid = false;
    }
    // Stop before making an API request when one or more fields are invalid.
    if (!formIsValid) return;
    // Read the login token saved by the register or login page.
    const token = localStorage.getItem("savyToken");
    // Send unauthenticated visitors to login because orders are protected.
    if (!token) {
        window.location.href = "login.html?next=cart.html";
        return;
    }
    // Explain that the order is being checked and submitted.
    message.textContent = "Placing your order...";
    message.className = "status-message";
    try {
        // Send product IDs, quantities, and delivery details to the API.
        const response = await fetch("/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                items: cart.map(function (item) {
                    return { productId: item.productId, quantity: item.quantity };
                }),
                shippingAddress: { name: name, email: email, phone: phone, address: address }
            })
        });
        // Convert the server response into a JavaScript object.
        const result = await response.json();
        // Send the visitor back to login when the token is invalid or expired.
        if (response.status === 401) {
            localStorage.removeItem("savyToken");
            localStorage.removeItem("savyUser");
            window.location.href = "login.html?next=cart.html";
            return;
        }
        // Display the error returned by the API when the order was not created.
        if (!response.ok) {
            message.textContent = result.message || "The order could not be placed.";
            message.className = "status-message error";
            return;
        }
        // Remove the cart items after MongoDB confirms the order was saved.
        cart = [];
        // Save the empty cart and refresh the visible cart count.
        saveCart();
        // Redraw the cart so the page shows that it is now empty.
        showCart();
        // Show the saved order number and the total calculated by the server.
        message.textContent = "Order placed! Order ID: " + result.order.id + " | Total: " + formatPrice(result.order.totalAmount);
        message.className = "status-message success";
        // Clear the delivery form after a successful order.
        document.getElementById("checkout-form").reset();
    } catch (error) {
        // Explain that the order request could not reach the backend.
        message.textContent = "Could not contact the server. Please try again.";
        message.className = "status-message error";
        // Print the technical error for debugging in the browser console.
        console.error("Order API error:", error);
    }
}

// Attach page-specific behavior after the HTML elements have loaded.
document.addEventListener("DOMContentLoaded", function () {
    // Refresh the cart count immediately on every page using store.js.
    updateCartCount();
    // Load database products when the homepage grid or cart needs them.
    if (document.getElementById("product-list") || document.getElementById("cart-items")) {
        loadProducts();
    }
    // Load one database product when the product detail page is open.
    if (document.getElementById("detail-page")) {
        loadProductDetails();
    }
    // Find the checkout form when the current page is cart.html.
    const checkoutForm = document.getElementById("checkout-form");
    // Attach the order handler when the checkout form exists.
    if (checkoutForm) checkoutForm.addEventListener("submit", submitOrder);
    // Handle add-to-cart and remove-from-cart buttons using event delegation.
    document.addEventListener("click", function (event) {
        // Check whether the user clicked an add-to-cart button or its child element.
        const addButton = event.target.closest(".add-to-cart-button, .product-add-to-cart");
        // Add the selected product when an add button was clicked.
        if (addButton) {
            // Read the product ID stored on the clicked button.
            const productId = addButton.dataset.id;
            // Use one unit by default on the product listing page.
            let quantity = 1;
            // Read the quantity field on the product detail page.
            if (addButton.classList.contains("product-add-to-cart")) {
                quantity = Number(document.getElementById("quantity").value);
            }
            // Add the product to the local cart and stop processing this click.
            addToCart(productId, quantity);
            return;
        }
        // Check whether the user clicked a remove button in the cart.
        const removeButton = event.target.closest(".cart-remove-button");
        // Remove the matching product when the remove button was clicked.
        if (removeButton) {
            // Read the database product ID from the button.
            const productId = removeButton.dataset.id;
            // Keep every cart item except the selected product.
            cart = cart.filter(function (item) {
                return String(item.productId) !== String(productId);
            });
            // Save the updated cart and redraw the cart page.
            saveCart();
            showCart();
        }
    });
    // Handle quantity changes in the cart page.
    document.addEventListener("change", function (event) {
        // Continue only when the changed input is a cart quantity field.
        if (!event.target.classList.contains("cart-quantity-input")) return;
        // Read the selected product ID and new quantity.
        const productId = event.target.dataset.productId;
        const quantity = Number(event.target.value);
        // Reject a quantity outside the allowed range of one to twenty.
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
            alert("Please enter a quantity between 1 and 20.");
            showCart();
            return;
        }
        // Find the matching cart line so its quantity can be updated.
        const cartItem = cart.find(function (item) {
            return String(item.productId) === String(productId);
        });
        // Update the quantity when the item is still in the cart.
        if (cartItem) cartItem.quantity = quantity;
        // Save and redraw the cart after the quantity has changed.
        saveCart();
        showCart();
    });
});
