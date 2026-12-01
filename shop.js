// ==============================
// PRODUCTS
// ==============================

const products = [
    {
        id: 1,
        name: "Samsung A10",
        price: 15000,
        image: "phone-images/pic-1.jpg",
        quantity: 1,
        description: "Samsung A10 smartphone with a modern design and useful features."
    },
    {
        id: 2,
        name: "GOOGLE ",
        price: 90000,
        image: "phone-images/pic-2.jpg",
        quantity: 1,
        description: "Latest Google smartphone with advanced camera features."
    },
    {
        id: 3,
        name: "GOOGLE PIXEL",
        price: 80000,
        image: "phone-images/pic-3.jpg",
        quantity: 1,
        description: "Google Pixel smartphone with excellent camera performance."
    },
    {
        id: 4,
        name: "SAMSUNG GALAXY A54",
        price: 70000,
        image: "phone-images/pic-4.jpg",
        quantity: 1,
        description: "Samsung Galaxy A54 smartphone with a sleek design and powerful performance."
    },
    {
        id: 5,
        name: "TECHNO CAMON 20",
        price: 40000,
        image: "phone-images/pic-5.jpg",
        quantity: 1,
        description: "Techno Camon 20 smartphone with a vibrant display and long-lasting battery."
    },
    {
        id: 6,
        name: "IPHONE 17 PRO MAX",
        price: 300000,
        image: "phone-images/pic-6.jpg",
        quantity: 1,
        description: "Latest iPhone with advanced features and exceptional performance."
    },
    {
        id: 7,
        name: "REDMI",
        price: 10000,
        image: "phone-images/pic-7.jpg",
        quantity: 1,
        description: "Redmi smartphone with a budget-friendly price and decent performance."
    },
    {
        id: 8,
        name: "IPHONE 16",
        price: 120000,
        image: "phone-images/pic-8.jpg",
        quantity: 1,
        description: "Latest iPhone with advanced features and exceptional performance."
    },
    {
        id: 9,
        name: "SAMSUNG GALAXY S23 ULTERA",
        price: 150000,
        image: "phone-images/pic-9.jpg",
        quantity: 1,
        description: "Samsung Galaxy S23 Ultra smartphone with cutting-edge features and exceptional performance."
    },
    {
        id: 10,
        name: "SAMSUNG S10",
        price: 25000,
        image: "phone-images/pic-10.jpg",
        quantity: 1,
        description: "Samsung S10 smartphone with a modern design and useful features."
    }
];


// ==============================
// SLICES / PAGINATION
// ==============================

let currentPage = 1;
let productsPerPage = 6;
let currentProductList = products;


// ==============================
// CART DATA
// ==============================

let cart =
    JSON.parse(localStorage.getItem("cart")) || [];


// ==============================
// DOM ELEMENTS
// ==============================

const productContainer =
    document.getElementById("products");

const cartCount =
    document.getElementById("cart-count");

const cartSubtotal =
    document.getElementById("cart-subtotal");

const cartShipping =
    document.getElementById("cart-shipping");

const checkoutBtn =
    document.getElementById("checkout-btn");

const cartPanel =
    document.getElementById("cart-panel");

const cartItems =
    document.getElementById("cart-items");

const cartTotal =
    document.getElementById("cart-total");

const closeCart =
    document.getElementById("close-cart");

const cartIcon =
    document.querySelector(".cart");


// ==============================
// PRODUCT DETAILS DOM
// ==============================

const productDetails =
    document.getElementById("product-details");

const closeDetails =
    document.getElementById("close-details");

const detailsImage =
    document.getElementById("details-image");

const detailsName =
    document.getElementById("details-name");

const detailsPrice =
    document.getElementById("details-price");

const detailsDescription =
    document.getElementById("details-description");

const detailsCart =
    document.getElementById("details-cart");


// ==============================
// SELECTED PRODUCT FOR DETAILS
// ==============================

let selectedProductId = null;


// ==============================
// PAGINATION DOM ELEMENTS
// ==============================

const prevPage =
    document.getElementById("prev-page");

const nextPage =
    document.getElementById("next-page");

const pageNumber =
    document.getElementById("page-number");


// ==============================
// CHECKOUT DOM ELEMENTS
// ==============================

const checkoutPanel =
    document.getElementById("checkout-panel");

const closeCheckout =
    checkoutPanel.querySelector("button");

const checkoutForm =
    document.getElementById("checkout-form");

const customerName =
    document.getElementById("customer-name");

const customerEmail =
    document.getElementById("customer-email");

const customerPhone =
    document.getElementById("customer-phone");

const customerAddress =
    document.getElementById("customer-address");


// ==============================
// CONFIRMATION DOM ELEMENTS
// ==============================

// confirmation

const orderId =
    "ord-" + Date.now();

const confirmationPanel =
    document.getElementById("confirmation-panel");

const orderElementId =
    document.getElementById("order-id");

const orderCustomer =
    document.getElementById("order-customer");

const orderTotal =
    document.getElementById("order-total");

const continueShopping =
    document.getElementById("continue-shopping");


// ==============================
// SAVE CART
// ==============================

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}


// ==============================
// DISPLAY PRODUCTS
// ==============================

function displayProducts(productList) {

    productContainer.innerHTML = "";

    // Remember the currently displayed list
    currentProductList = productList;

    let totalPages =
        Math.ceil(
            productList.length /
            productsPerPage
        );


    // ==============================
    // NO PRODUCTS FOUND
    // ==============================

    if (productList.length === 0) {

        currentPage = 1;

        productContainer.innerHTML = `
            <p class="no-products" style="text-align: center; padding: 40px 10px; font-size: 20px; color: #666; grid-column: 1 / -1;">
                No products found. Try another search.
            </p>
        `;

        prevPage.style.display = "none";
        nextPage.style.display = "none";
        pageNumber.textContent = "";

        return;

    }

    // Show pagination again when products are available
    prevPage.style.display = "";
    nextPage.style.display = "";


    // ==============================
    // MAKE SURE CURRENT PAGE IS VALID
    // ==============================

    if (totalPages === 0) {

        currentPage = 1;

    }
    else if (currentPage > totalPages) {

        currentPage = totalPages;

    }


    // ==============================
    // DISABLE PAGINATION BUTTONS
    // ==============================

    prevPage.disabled =
        currentPage === 1;

    nextPage.disabled =
        currentPage === totalPages;


    // ==============================
    // SLICE
    // ==============================

    let start =
        (currentPage - 1) *
        productsPerPage;

    let end =
        start + productsPerPage;

    let pageProducts =
        productList.slice(start, end);


    // ==============================
    // DISPLAY PRODUCTS
    // ==============================

    pageProducts.forEach(function (product) {

        let card =
            document.createElement("div");

        card.className =
            "productCard";

        card.innerHTML = `
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p class="price">price: ${product.price} ETB</p>

            <button class="details-button">
                View Details
            </button>

            <button class="button">
                Add to Cart
            </button>
        `;


        // ==============================
        // VIEW DETAILS
        // ==============================

        const detailsButton =
            card.querySelector(
                ".details-button"
            );

        detailsButton.addEventListener(
            "click",
            function () {

                // Remember which product
                // is currently opened
                selectedProductId =
                    product.id;

                detailsImage.src =
                    product.image;

                detailsName.textContent =
                    product.name;

                detailsPrice.textContent =
                    product.price + " ETB";

                detailsDescription.textContent =
                    product.description;

                productDetails.style.display =
                    "block";

            }
        );


        // ==============================
        // ADD TO CART
        // ==============================

        const addBtn =
            card.querySelector(".button");

        addBtn.addEventListener(
            "click",
            function () {

                let existingProduct =
                    cart.find(function (item) {

                        return item.id === product.id;

                    });


                if (existingProduct) {

                    existingProduct.quantity++;

                }
                else {

                    cart.push({

                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        quantity: 1

                    });

                }


                saveCart();

                updateCart();

                displayCart();

            }
        );


        productContainer.appendChild(card);

    });


    // ==============================
    // PAGE NUMBER
    // ==============================

    pageNumber.textContent =
        currentPage;

}


// ==============================
// DISPLAY ALL PRODUCTS
// ==============================

displayProducts(products);


// ==============================
// UPDATE CART COUNT
// ==============================

function updateCart() {

    let totalItem =
        cart.reduce(
            function (total, item) {

                return total +
                    item.quantity;

            },
            0
        );

    cartCount.innerHTML =
        totalItem;

}


updateCart();


// ==============================
// DISPLAY CART
// ==============================

function displayCart() {

    cartItems.innerHTML = "";

    cart.forEach(function (item) {

        let cartItem =
            document.createElement("div");

        cartItem.className =
            "cart-Item";

        cartItem.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p>${item.price}$ x ${item.quantity}</p>
            </div>

            <div class="quantity">
                <button class="minus">-</button>
                <span>${item.quantity}</span>
                <button class="plus">+</button>
            </div>

            <button class="remove">
                delate
            </button>
        `;


        // ==============================
        // PLUS BUTTON
        // ==============================

        const plusBtn =
            cartItem.querySelector(".plus");

        plusBtn.addEventListener(
            "click",
            function () {

                item.quantity++;

                saveCart();

                displayCart();

                updateCart();

            }
        );


        // ==============================
        // MINUS BUTTON
        // ==============================

        const minusBtn =
            cartItem.querySelector(".minus");

        minusBtn.addEventListener(
            "click",
            function () {

                if (item.quantity > 1) {

                    item.quantity--;

                }
                else {

                    removeFromCart(
                        item.id
                    );

                }

                saveCart();

                displayCart();

                updateCart();

            }
        );


        // ==============================
        // REMOVE BUTTON
        // ==============================

        const removeButton =
            cartItem.querySelector(".remove");

        removeButton.addEventListener(
            "click",
            function () {

                removeFromCart(
                    item.id
                );

                saveCart();

                displayCart();

                updateCart();

            }
        );


        cartItems.appendChild(cartItem);

    });


    // ==============================
    // SUBTOTAL
    // ==============================

    let subtotal =
        cart.reduce(
            function (sum, item) {

                return sum +
                    (
                        item.price *
                        item.quantity
                    );

            },
            0
        );


    // ==============================
    // SHIPPING
    // ==============================

    let shipping =
        cart.length > 0
            ? 10
            : 0;


    // ==============================
    // TOTAL
    // ==============================

    let total =
        subtotal + shipping;

    cartSubtotal.innerHTML =
        subtotal;

    cartShipping.innerHTML =
        shipping;

    cartTotal.innerHTML =
        total;

}


// ==============================
// REMOVE FROM CART
// ==============================

function removeFromCart(product) {

    cart =
        cart.filter(
            function (item) {

                return item.id !== product;

            }
        );

}


// ==============================
// CART OPEN / CLOSE
// ==============================

cartIcon.addEventListener(
    "click",
    function () {

        cartPanel.style.right =
            "0";

        displayCart();

    }
);


closeCart.addEventListener(
    "click",
    function () {

        cartPanel.style.right =
            "-400px";

    }
);


// ==============================
// CHECKOUT
// ==============================

checkoutBtn.addEventListener(
    "click",
    function () {

        if (cart.length === 0) {

            alert(
                "your cart is empty"
            );

            return;

        }
        else {

            checkoutPanel.style.right =
                "0";

        }

    }
);


closeCheckout.addEventListener(
    "click",
    function () {

        checkoutPanel.style.right =
            "-450px";

    }
);


// ==============================
// CHECKOUT FORM
// ==============================

checkoutForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        let name =
            customerName.value;

        let email =
            customerEmail.value;

        let phone =
            customerPhone.value;

        let address =
            customerAddress.value;


        if (name === "") {

            alert(
                "please enter your name."
            );

            return;

        }


        if (email === "") {

            alert(
                "please enter your email."
            );

            return;

        }


        if (phone === "") {

            alert(
                "please enter your phone."
            );

            return;

        }


        if (phone.length != 10) {

            alert(
                "phone number must contain only 10 digits."
            );

            return;

        }


        if (address === "") {

            alert(
                "please enter your address."
            );

            return;

        }


        let order = {

            id: orderId,

            customer: {

                name: name,
                email: email,
                phone: phone,
                address: address

            },

            products: cart,

            total: cart.reduce(
                function (sum, item) {

                    return sum +
                        (
                            item.price *
                            item.quantity
                        ) +
                        10;

                },
                0
            )

        };


        // console.log("order:", order);


        cart = [];

        localStorage.removeItem("cart");


        updateCart();

        displayCart();

        checkoutForm.reset();


        checkoutPanel.style.right =
            "-450px";

        cartPanel.style.right =
            "-450px";


        orderElementId.innerHTML =
            orderId;

        orderCustomer.innerHTML =
            order.customer.name;

        orderTotal.innerHTML =
            order.total;


        confirmationPanel.style.display =
            "flex";


        continueShopping.addEventListener(
            "click",
            function () {

                confirmationPanel.style.display =
                    "none";

                confirmationPanel.style.transition =
                    "0.3s";

            }
        );

    }
);
let searchInput =
    document.getElementById(
        "search-input"
    );


searchInput.addEventListener(
    "input",
    function () {

        let searchTex =
            searchInput.value.toLowerCase();


        let filteredProduct =
            products.filter(
                function (product) {

                    return product.name
                        .toLowerCase()
                        .includes(searchTex);

                }
            );


        // Start from page 1
        currentPage = 1;


        displayProducts(
            filteredProduct
        );

    }
);


// ==============================
// SORTING
// ==============================

const sortProducts =
    document.getElementById(
        "sort-products"
    );


sortProducts.addEventListener(
    "change",
    function () {

        let sortedProducts =
            [...products];


        if (
            sortProducts.value ===
            "price-low"
        ) {

            sortedProducts.sort(
                function (a, b) {

                    return a.price -
                        b.price;

                }
            );

        }


        else if (
            sortProducts.value ===
            "price-high"
        ) {

            sortedProducts.sort(
                function (a, b) {

                    return b.price -
                        a.price;

                }
            );

        }


        else if (
            sortProducts.value ===
            "name-a-z"
        ) {

            sortedProducts.sort(
                function (a, b) {

                    return a.name.localeCompare(
                        b.name
                    );

                }
            );

        }


        else if (
            sortProducts.value ===
            "name-z-a"
        ) {

            sortedProducts.sort(
                function (a, b) {

                    return b.name.localeCompare(
                        a.name
                    );

                }
            );

        }


        // Start from page 1 after sorting
        currentPage = 1;


        displayProducts(
            sortedProducts
        );

    }
);


// ==============================
// NEXT PAGE
// ==============================

nextPage.addEventListener(
    "click",
    function () {

        let totalPages =
            Math.ceil(
                currentProductList.length /
                productsPerPage
            );


        if (
            currentPage <
            totalPages
        ) {

            currentPage++;

            displayProducts(
                currentProductList
            );

        }

    }
);


// ==============================
// PREVIOUS PAGE
// ==============================

prevPage.addEventListener(
    "click",
    function () {

        if (currentPage > 1) {

            currentPage--;

            displayProducts(
                currentProductList
            );

        }

    }
);


// ==============================
// CLOSE PRODUCT DETAILS
// ==============================

closeDetails.addEventListener(
    "click",
    function () {

        productDetails.style.display =
            "none";

        selectedProductId = null;

    }
);


// ==============================
// ADD TO CART FROM DETAILS
// ==============================

detailsCart.addEventListener(
    "click",
    function () {

        // Make sure a product is selected
        if (selectedProductId === null) {
            return;
        }


        // Find the selected product
        let product =
            products.find(
                function (item) {

                    return item.id ===
                        selectedProductId;

                }
            );


        if (!product) {
            return;
        }


        // Check if product already exists
        // in the cart
        let existingProduct =
            cart.find(
                function (item) {

                    return item.id ===
                        product.id;

                }
            );


        // If it exists, increase quantity
        if (existingProduct) {

            existingProduct.quantity++;

        }


        // If it does not exist, add it
        else {

            cart.push({

                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1

            });

        }


        // Save updated cart
        saveCart();


        // Update cart number
        updateCart();


        // Update cart contents
        displayCart();


        // Close product details
        productDetails.style.display =
            "none";

        selectedProductId = null;

    }
);