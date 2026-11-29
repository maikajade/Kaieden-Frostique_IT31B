/* =====================================================
   CART (safe load/save)
===================================================== */

function loadCart() {
    try {
        const data = JSON.parse(localStorage.getItem("cart"));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

let cart = loadCart();

function saveCart() {
    try {
        localStorage.setItem("cart", JSON.stringify(cart));
    } catch (error) {
        console.error("Cart save failed:", error);
        alert("Storage is full. Please remove some saved data.");
    }
}

function updateCartCount() {
    const cartCount = document.getElementById("cart-count");
    if (!cartCount) return;

    cartCount.textContent =
        cart.reduce(
            (t, i) => t + Number(i.quantity || 1),
            0
        );
}


/* =====================================================
   ADDED TO CART NOTIFICATION
===================================================== */

function showCartNotification(itemName = "Cake") {

    const old =
        document.getElementById("cart-notification");

    if (old) old.remove();

    const n = document.createElement("div");

    n.id = "cart-notification";

    n.innerHTML = `
        <div style="display:flex;align-items:flex-start;gap:12px;">

            <div style="
                width:34px;
                height:34px;
                min-width:34px;
                border-radius:50%;
                background:#795548;
                color:#FFF;
                display:flex;
                align-items:center;
                justify-content:center;
                font-size:17px;
                font-weight:bold;
            ">✓</div>

            <div style="flex:1;min-width:0;">

                <div style="
                    color:#3E3028;
                    font-size:14px;
                    font-weight:700;
                    margin-bottom:3px;
                ">
                    Added to Cart!
                </div>

                <div style="
                    color:#89796B;
                    font-size:12px;
                    line-height:1.4;
                    white-space:nowrap;
                    overflow:hidden;
                    text-overflow:ellipsis;
                ">
                    ${itemName}
                </div>

                <button
                    type="button"
                    id="notification-view-cart"
                    style="
                        margin-top:9px;
                        padding:7px 11px;
                        border:none;
                        border-radius:5px;
                        background:#795548;
                        color:#FFF;
                        font-family:inherit;
                        font-size:11px;
                        font-weight:600;
                        cursor:pointer;
                    "
                >
                    View Cart
                </button>

            </div>

            <button
                type="button"
                id="notification-close"
                style="
                    border:none;
                    background:none;
                    color:#89796B;
                    font-size:18px;
                    line-height:1;
                    cursor:pointer;
                    padding:0;
                "
            >
                ×
            </button>

        </div>
    `;

    Object.assign(n.style, {
        position: "fixed",
        top: "95px",
        right: "25px",
        width: "300px",
        maxWidth: "calc(100vw - 40px)",
        background: "#F8F5EF",
        border: "1px solid #E5DBCE",
        borderLeft: "5px solid #795548",
        borderRadius: "12px",
        padding: "16px",
        boxShadow: "0 12px 35px rgba(62,48,40,.18)",
        zIndex: "99999",
        animation: "cartNotificationIn .3s ease"
    });

    document.body.appendChild(n);

    n.querySelector(
        "#notification-view-cart"
    ).addEventListener("click", () => {
        window.location.href = "cart.html";
    });

    n.querySelector(
        "#notification-close"
    ).addEventListener("click", () => {
        n.remove();
    });

    setTimeout(() => {

        if (document.body.contains(n)) {
            n.remove();
        }

    }, 4000);
}


if (!document.getElementById("cart-notification-style")) {

    const s = document.createElement("style");

    s.id = "cart-notification-style";

    s.textContent = `
        @keyframes cartNotificationIn {
            from {
                opacity:0;
                transform:translateX(25px);
            }

            to {
                opacity:1;
                transform:translateX(0);
            }
        }
    `;

    document.head.appendChild(s);
}


/* =====================================================
   CUSTOM CAKE MINI PREVIEW
===================================================== */

function getCustomCakePreview(item) {

    const color =
        item.colorCode || "#f6b6d0";

    const toppingEmoji = {

        "Strawberries": "🍓",
        "Sprinkles": "🌈",
        "Chocolate Chips": "🍫",
        "Macarons": "🧁",
        "Pearls": "⚪"

    };

    const topping =
        toppingEmoji[item.topping] || "🍓";

    const flavor =
        item.flavor || "Custom";

    return `
        <div style="
            width:120px;
            height:145px;
            display:flex;
            flex-direction:column;
            align-items:center;
            justify-content:flex-start;
            flex-shrink:0;
        ">

            <div style="
                font-size:10px;
                color:#89796B;
                margin-bottom:5px;
                font-weight:600;
                text-align:center;
            ">
                FINAL CAKE PREVIEW
            </div>

            <div style="
                position:relative;
                width:100px;
                height:88px;
                margin-top:2px;
            ">

                <div style="
                    position:absolute;
                    top:10px;
                    left:8px;
                    width:84px;
                    height:27px;
                    border-radius:50%;
                    background:${color};
                    border:2px solid rgba(0,0,0,.08);
                    z-index:3;
                ">
                    <span style="
                        position:absolute;
                        top:1px;
                        left:0;
                        width:100%;
                        text-align:center;
                        font-size:17px;
                        line-height:24px;
                    ">
                        ${topping}
                    </span>
                </div>

                <div style="
                    position:absolute;
                    top:24px;
                    left:8px;
                    width:84px;
                    height:53px;
                    background:${color};
                    border:2px solid rgba(0,0,0,.08);
                    border-top:none;
                    border-radius:0 0 12px 12px;
                "></div>

                <div style="
                    position:absolute;
                    bottom:3px;
                    left:0;
                    width:100px;
                    height:9px;
                    border-radius:50%;
                    background:#E9DFD0;
                    border:1px solid #D8C3A5;
                "></div>

            </div>

            <div style="
                font-size:10px;
                color:#3E3028;
                font-weight:600;
                margin-top:3px;
                text-align:center;
            ">
                ${flavor} Cake
            </div>

        </div>
    `;
}


/* =====================================================
   DISPLAY CART
===================================================== */

/* =====================================================
   CART LIMITS (max per cake + stock)
===================================================== */

const MAX_PER_CAKE = 10;

function isCustomItem(item) {
    return String((item && item.type) || "").toLowerCase().indexOf("custom") !== -1;
}

function stockKnown(item) {
    return !isCustomItem(item) &&
        item.stock !== null &&
        item.stock !== undefined &&
        !isNaN(Number(item.stock));
}

/* Ilan na ng cake na ito ang nasa cart (lahat ng lines na parehong cake) */
function cakeTotalInCart(item) {

    if (isCustomItem(item)) {
        return Number(item.quantity || 1);
    }

    return cart
        .filter(c => !isCustomItem(c) && c.name === item.name)
        .reduce((sum, c) => sum + Number(c.quantity || 1), 0);
}

/* Pinakamataas na pwede: 10 o ang natitirang stock, alin ang mas mababa */
function cakeCap(item) {

    if (stockKnown(item)) {
        return Math.max(0, Math.min(MAX_PER_CAKE, Number(item.stock)));
    }

    return MAX_PER_CAKE;
}

function cartNote(item) {

    const style =
        "font-size:11px;font-weight:600;text-align:center;max-width:150px;";

    if (stockKnown(item) && Number(item.stock) <= 0) {
        return '<div style="' + style + 'color:#B85C5C;">OUT OF STOCK<br>Please remove this item</div>';
    }

    if (cakeTotalInCart(item) >= cakeCap(item)) {

        const text =
            stockKnown(item) && Number(item.stock) < MAX_PER_CAKE
                ? "Only " + Number(item.stock) + " left"
                : "Max " + MAX_PER_CAKE + " per cake";

        return '<div style="' + style + 'color:#C58B2B;">' + text + '</div>';
    }

    return "";
}

/* Ibinababa ang quantity kapag sobra sa limit. Returns true kung may binago. */
function fixCartLimits() {

    let adjusted = false;

    cart.forEach(item => {
        if (isCustomItem(item) && Number(item.quantity || 1) > MAX_PER_CAKE) {
            item.quantity = MAX_PER_CAKE;
            adjusted = true;
        }
    });

    const names = [];

    cart.forEach(item => {
        if (!isCustomItem(item) && names.indexOf(item.name) === -1) {
            names.push(item.name);
        }
    });

    names.forEach(name => {

        const lines = cart.filter(i => !isCustomItem(i) && i.name === name);
        const cap = cakeCap(lines[0]);

        if (cap <= 0) return;

        let total = lines.reduce((sum, i) => sum + Number(i.quantity || 1), 0);

        for (let k = lines.length - 1; k >= 0 && total > cap; k--) {

            const q = Number(lines[k].quantity || 1);
            const cut = Math.min(q - 1, total - cap);

            if (cut > 0) {
                lines[k].quantity = q - cut;
                total -= cut;
                adjusted = true;
            }
        }
    });

    return adjusted;
}

/* Kinukuha ang tunay na stock sa database para hindi luma ang nasa cart */
async function syncCartStock() {

    if (!document.getElementById("cart-items")) return false;

    cart = loadCart();

    let changed = false;

    if (cart.some(i => !isCustomItem(i))) {

        try {

            const res = await fetch("API/get_cakes.php");
            const data = await res.json();

            if (data && data.success) {

                const stockByName = {};

                data.cakes.forEach(c => {
                    stockByName[c.name] = Number(c.stock || 0);
                });

                cart.forEach(item => {

                    if (isCustomItem(item)) return;

                    if (stockByName[item.name] !== undefined &&
                        item.stock !== stockByName[item.name]) {

                        item.stock = stockByName[item.name];
                        changed = true;
                    }
                });
            }

        } catch (error) {
            /* walang koneksyon: ang server pa rin ang magbabantay sa checkout */
        }
    }

    const adjusted = fixCartLimits();

    if (changed || adjusted) {
        saveCart();
        updateCartCount();
        displayCart();
    }

    if (adjusted) {
        alert(
            "Some quantities were lowered to match the available stock " +
            "(maximum " + MAX_PER_CAKE + " per cake)."
        );
    }

    return changed || adjusted;
}


function displayCart() {

    const cartContainer =
        document.getElementById("cart-items");

    const cartTotal =
        document.getElementById("cart-total");

    if (!cartContainer) return;

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div style="
                text-align:center;
                padding:50px 20px;
                color:#89796B;
            ">

                <div style="
                    font-size:45px;
                    margin-bottom:15px;
                ">
                    🛒
                </div>

                <h3 style="
                    color:#3E3028;
                    margin-bottom:8px;
                ">
                    Your cart is empty
                </h3>

                <p>
                    Add a cake to get started.
                </p>

            </div>
        `;

        if (cartTotal) {
            cartTotal.textContent = "₱0.00";
        }

        return;
    }

    let totalAmount = 0;

    const row = (label, value) =>
        `<div><strong>${label}:</strong> ${value}</div>`;

    cartContainer.innerHTML = cart.map(
        (item, index) => {

            const quantity =
                Number(item.quantity || 1);

            const price =
                Number(item.price || 0);

            const itemTotal =
                price * quantity;

            totalAmount += itemTotal;

            const isCustom =
                item.type === "Custom Cake";

            const imageHTML = isCustom

                ? getCustomCakePreview(item)

                : `
                    <div style="
                        width:120px;
                        height:120px;
                        display:flex;
                        align-items:center;
                        justify-content:center;
                        flex-shrink:0;
                    ">

                        ${
                            item.image

                            ? `
                                <img
                                    src="${item.image}"
                                    alt="${item.name || "Cake"}"
                                    style="
                                        width:100%;
                                        height:100%;
                                        object-fit:contain;
                                        border-radius:8px;
                                    "
                                >
                            `

                            : `
                                <div style="font-size:50px;">
                                    🎂
                                </div>
                            `
                        }

                    </div>
                `;

            const detailsHTML = isCustom

                ? row("Type", "Custom Cake") +
                  row(
                      "Flavor",
                      item.flavor || "—"
                  ) +
                  row(
                      "Size",
                      item.size || "—"
                  ) +
                  row(
                      "Frosting",
                      item.color || "Pink"
                  ) +
                  row(
                      "Topping",
                      item.topping || "—"
                  ) +
                  (
                      item.message
                          ? row(
                              "Message",
                              item.message
                          )
                          : ""
                  )

                : row(
                    "Type",
                    "Ready-Made Cake"
                  ) +
                  (
                      item.flavor
                          ? row(
                              "Flavor",
                              item.flavor
                          )
                          : ""
                  ) +
                  (
                      item.size
                          ? row(
                              "Size",
                              item.size
                          )
                          : ""
                  ) +
                  (
                      item.topping
                          ? row(
                              "Topping",
                              item.topping
                          )
                          : ""
                  );

            const qtyBtn = `
                width:28px;
                height:28px;
                border:1px solid #E5DBCE;
                background:#E9DFD0;
                color:#3E3028;
                border-radius:4px;
                cursor:pointer;
                font-weight:bold;
            `;

            return `
                <div
                    class="cart-item"
                    data-index="${index}"
                    style="
                        display:flex;
                        align-items:center;
                        gap:18px;
                        padding:20px;
                        margin-bottom:15px;
                        background:#FFF;
                        border:1px solid #E5DBCE;
                        border-radius:10px;
                    "
                >

                    ${imageHTML}

                    <div style="
                        flex:1;
                        min-width:0;
                    ">

                        ${
                            isCustom

                                ? `
                                    <div style="
                                        display:inline-block;
                                        font-size:9px;
                                        font-weight:700;
                                        letter-spacing:1px;
                                        color:#795548;
                                        background:#E9DFD0;
                                        padding:4px 7px;
                                        border-radius:4px;
                                        margin-bottom:7px;
                                    ">
                                        FINAL CAKE PREVIEW
                                    </div>
                                `

                                : ""
                        }

                        <h3 style="
                            color:#3E3028;
                            margin-bottom:8px;
                            font-family:Georgia,serif;
                        ">
                            ${item.name || "Cake"}
                        </h3>

                        <div style="
                            color:#89796B;
                            font-size:12px;
                            line-height:1.7;
                        ">
                            ${detailsHTML}
                        </div>

                        <div style="
                            margin-top:10px;
                            font-weight:700;
                            color:#795548;
                        ">
                            ₱${price.toFixed(2)}
                        </div>

                    </div>

                    <div style="
                        display:flex;
                        flex-direction:column;
                        align-items:center;
                        gap:8px;
                    ">

                        <div style="
                            display:flex;
                            align-items:center;
                            gap:7px;
                        ">

                            <button
                                type="button"
                                class="quantity-minus"
                                data-index="${index}"
                                style="${qtyBtn}"
                            >
                                −
                            </button>

                            <span style="
                                min-width:25px;
                                text-align:center;
                                font-weight:600;
                            ">
                                ${quantity}
                            </span>

                            <button
                                type="button"
                                class="quantity-plus"
                                data-index="${index}"
                                style="${qtyBtn}"
                            >
                                +
                            </button>

                        </div>

                        ${cartNote(item)}

                        <button
                            type="button"
                            class="remove-cart-item"
                            data-index="${index}"
                            style="
                                border:none;
                                background:none;
                                color:#89796B;
                                cursor:pointer;
                                font-size:11px;
                            "
                        >
                            Remove
                        </button>

                    </div>

                    <div style="
                        min-width:90px;
                        text-align:right;
                        font-weight:700;
                        color:#3E3028;
                    ">
                        ₱${itemTotal.toFixed(2)}
                    </div>

                </div>
            `;
        }
    ).join("");

    if (cartTotal) {
        cartTotal.textContent =
            `₱${totalAmount.toFixed(2)}`;
    }

    document.querySelectorAll(
        ".quantity-minus"
    ).forEach(button => {

        button.addEventListener(
            "click",
            function () {

                const i =
                    Number(this.dataset.index);

                if (
                    cart[i] &&
                    Number(cart[i].quantity) > 1
                ) {
                    cart[i].quantity--;
                }

                saveCart();
                updateCartCount();
                displayCart();
            }
        );

    });

    document.querySelectorAll(
        ".quantity-plus"
    ).forEach(button => {

        button.addEventListener(
            "click",
            function () {

                const i =
                    Number(this.dataset.index);

                if (cart[i]) {

                    const item = cart[i];

                    if (stockKnown(item) && Number(item.stock) <= 0) {
                        alert(
                            item.name +
                            " is out of stock. Please remove it from your cart."
                        );
                        return;
                    }

                    if (cakeTotalInCart(item) >= cakeCap(item)) {

                        alert(
                            stockKnown(item) && Number(item.stock) < MAX_PER_CAKE
                                ? "Only " + Number(item.stock) + " " + item.name + " in stock."
                                : "Maximum of " + MAX_PER_CAKE + " per cake in one order."
                        );

                        return;
                    }

                    item.quantity =
                        Number(
                            item.quantity || 1
                        ) + 1;
                }

                saveCart();
                updateCartCount();
                displayCart();
            }
        );

    });

    document.querySelectorAll(
        ".remove-cart-item"
    ).forEach(button => {

        button.addEventListener(
            "click",
            function () {

                cart.splice(
                    Number(this.dataset.index),
                    1
                );

                saveCart();
                updateCartCount();
                displayCart();
            }
        );

    });
}


/* =====================================================
   CUSTOM CAKE
===================================================== */

function setupCustomCake() {

    const $ = id =>
        document.getElementById(id);

    const flavorSelect = $("flavor");
    const sizeSelect = $("size");
    const toppingSelect = $("topping");
    const cakeNameInput = $("cake-name");
    const messageInput = $("message");
    const colorName = $("color-name");
    const addButton = $("add-to-cart");

    const cakeTop =
        document.querySelector(
            "#cake-preview .cake-top"
        );

    const cakeSide =
        document.querySelector(
            "#cake-preview .cake-side"
        );

    const decoration =
        $("cake-decoration");

    const previewName =
        $("preview-name");

    const previewPrice =
        $("preview-price");

    if (
        !flavorSelect ||
        !sizeSelect ||
        !toppingSelect ||
        !addButton
    ) {
        return;
    }

    const sizePrices = {
        "6-inch": 650,
        "8-inch": 900,
        "10-inch": 1300
    };

    const toppingPrices = {
        "Strawberries": 50,
        "Sprinkles": 30,
        "Chocolate Chips": 40,
        "Macarons": 100,
        "Pearls": 60
    };

    const emojiMap = {
        "Strawberries": "🍓",
        "Sprinkles": "🌈",
        "Chocolate Chips": "🍫",
        "Macarons": "🧁",
        "Pearls": "⚪"
    };

    let selectedColor = "#f6b6d0";
    let selectedColorName = "Pink";

    function updateFlavorPreview() {

        const flavor =
            flavorSelect.value ||
            "Strawberry";

        const customName =
            cakeNameInput
                ? cakeNameInput.value.trim()
                : "";

        if (previewName) {

            previewName.textContent =
                customName ||
                `${flavor} Cake`;
        }
    }

    function updateTopping() {

        if (!decoration) return;

        const emoji =
            emojiMap[toppingSelect.value] ||
            "🍓";

        decoration.innerHTML = `
            <span>${emoji}</span>
            <span>${emoji}</span>
            <span>${emoji}</span>
        `;
    }

    function updatePrice() {

        const total =
            Number(
                sizePrices[sizeSelect.value] ||
                0
            ) +
            Number(
                toppingPrices[toppingSelect.value] ||
                0
            );

        if (previewPrice) {

            previewPrice.textContent =
                `₱${total.toFixed(2)}`;
        }
    }

    function updateColor() {

        if (cakeTop) {
            cakeTop.style.background =
                selectedColor;
        }

        if (cakeSide) {
            cakeSide.style.background =
                selectedColor;
        }

        if (colorName) {
            colorName.textContent =
                selectedColorName;
        }
    }

    flavorSelect.addEventListener(
        "change",
        updateFlavorPreview
    );

    if (cakeNameInput) {

        cakeNameInput.addEventListener(
            "input",
            updateFlavorPreview
        );
    }

    sizeSelect.addEventListener(
        "change",
        updatePrice
    );

    toppingSelect.addEventListener(
        "change",
        () => {

            updateTopping();
            updatePrice();

        }
    );

    document.querySelectorAll(
        ".color-choice"
    ).forEach(button => {

        button.addEventListener(
            "click",
            function () {

                selectedColor =
                    this.dataset.color ||
                    "#f6b6d0";

                selectedColorName =
                    this.dataset.name ||
                    "Pink";

                updateColor();
            }
        );

    });

    addButton.addEventListener(
        "click",
        function () {

            const flavor =
                flavorSelect.value;

            const size =
                sizeSelect.value;

            const topping =
                toppingSelect.value;

            if (!flavor) {
                alert(
                    "Please select a flavor."
                );
                return;
            }

            if (!size) {
                alert(
                    "Please select a cake size."
                );
                return;
            }

            if (!topping) {
                alert(
                    "Please select a topping."
                );
                return;
            }

            const customName =
                cakeNameInput
                    ? cakeNameInput.value.trim()
                    : "";

            const message =
                messageInput
                    ? messageInput.value.trim()
                    : "";

            const customCake = {

                id:
                    "CUSTOM-" +
                    Date.now(),

                type:
                    "Custom Cake",

                name:
                    customName ||
                    `${flavor} Cake`,

                image:
                    "",

                flavor:
                    flavor,

                size:
                    size,

                color:
                    selectedColorName,

                colorCode:
                    selectedColor,

                topping:
                    topping,

                message:
                    message,

                price:
                    Number(
                        sizePrices[size] ||
                        0
                    ) +
                    Number(
                        toppingPrices[topping] ||
                        0
                    ),

                quantity:
                    1
            };

            cart = loadCart();

            cart.push(customCake);

            saveCart();
            updateCartCount();

            showCartNotification(
                customCake.name
            );
        }
    );

    updateFlavorPreview();
    updateTopping();
    updatePrice();
    updateColor();
}


/* =====================================================
   READY-MADE CAKES
===================================================== */

function setupReadyMadeCakes() {

    if (
        !document.querySelector(
            ".ready-made-btn"
        )
    ) {
        return;
    }

    document.addEventListener(
        "click",
        function (event) {

            const button =
                event.target.closest(
                    ".ready-made-btn"
                );

            if (!button) return;

            const cake = {

                id:
                    "CAKE-" +
                    Date.now(),

                type:
                    "Ready-Made Cake",

                name:
                    button.dataset.cake ||
                    "Ready-Made Cake",

                image:
                    button.dataset.image ||
                    "",

                flavor:
                    button.dataset.flavor ||
                    "",

                size:
                    button.dataset.size ||
                    "",

                topping:
                    button.dataset.topping ||
                    "",

                price:
                    Number(
                        button.dataset.price ||
                        0
                    ),

                stock:
                    button.dataset.stock === undefined
                        ? null
                        : Number(button.dataset.stock),

                quantity:
                    1
            };

            if (
                button.classList.contains(
                    "buy-now-btn"
                )
            ) {

                cart = [cake];

                saveCart();
                updateCartCount();

                window.location.href =
                    "cart.html";

                return;
            }

            openReadyMadeOrder(cake);
        }
    );
}


/* =====================================================
   READY-MADE ORDER MODAL
===================================================== */

function openReadyMadeOrder(cake) {

    const old =
        document.getElementById(
            "ready-made-order-modal"
        );

    if (old) old.remove();

    const modal =
        document.createElement("div");

    modal.id =
        "ready-made-order-modal";

    const sq = `
        width:30px;
        height:30px;
        border:1px solid #E5DBCE;
        background:#E9DFD0;
        border-radius:4px;
        cursor:pointer;
    `;

    modal.innerHTML = `
        <div style="
            position:fixed;
            inset:0;
            background:rgba(62,48,40,.55);
            display:flex;
            align-items:center;
            justify-content:center;
            padding:20px;
            z-index:9999;
        ">

            <div style="
                width:440px;
                max-width:100%;
                background:#F8F5EF;
                border:1px solid #E5DBCE;
                border-radius:10px;
                padding:25px;
                box-shadow:0 20px 50px rgba(0,0,0,.2);
            ">

                <h2 style="
                    font-family:Georgia,serif;
                    color:#3E3028;
                    margin-bottom:18px;
                ">
                    Review Your Cake
                </h2>

                <div style="
                    display:flex;
                    gap:18px;
                    align-items:center;
                    margin-bottom:20px;
                ">

                    ${
                        cake.image

                        ? `
                            <img
                                src="${cake.image}"
                                alt="${cake.name}"
                                style="
                                    width:110px;
                                    height:110px;
                                    object-fit:contain;
                                "
                            >
                        `

                        : `
                            <div style="
                                width:110px;
                                height:110px;
                                display:flex;
                                align-items:center;
                                justify-content:center;
                                font-size:55px;
                            ">
                                🎂
                            </div>
                        `
                    }

                    <div>

                        <h3 style="
                            color:#3E3028;
                            margin-bottom:8px;
                        ">
                            ${cake.name}
                        </h3>

                        <div style="
                            color:#89796B;
                            font-size:12px;
                            line-height:1.7;
                        ">

                            ${
                                cake.flavor
                                    ? `Flavor: ${cake.flavor}<br>`
                                    : ""
                            }

                            ${
                                cake.size
                                    ? `Size: ${cake.size}<br>`
                                    : ""
                            }

                            ${
                                cake.topping
                                    ? `Topping: ${cake.topping}<br>`
                                    : ""
                            }

                        </div>

                    </div>

                </div>

                <div style="
                    display:flex;
                    align-items:center;
                    justify-content:space-between;
                    margin-bottom:20px;
                ">

                    <strong>
                        Quantity
                    </strong>

                    <div style="
                        display:flex;
                        align-items:center;
                        gap:10px;
                    ">

                        <button
                            type="button"
                            id="ready-minus"
                            style="${sq}"
                        >
                            −
                        </button>

                        <span
                            id="ready-quantity"
                            style="
                                min-width:25px;
                                text-align:center;
                                font-weight:bold;
                            "
                        >
                            1
                        </span>

                        <button
                            type="button"
                            id="ready-plus"
                            style="${sq}"
                        >
                            +
                        </button>

                    </div>

                </div>

                <div style="
                    display:flex;
                    justify-content:space-between;
                    border-top:1px solid #E5DBCE;
                    padding-top:15px;
                    margin-bottom:20px;
                    font-weight:bold;
                    color:#3E3028;
                ">

                    <span>Total</span>

                    <span id="ready-total">
                        ₱${Number(cake.price).toFixed(2)}
                    </span>

                </div>

                <div style="
                    display:flex;
                    gap:10px;
                ">

                    <button
                        type="button"
                        id="ready-add"
                        class="btn"
                        style="
                            flex:1;
                            margin-top:0;
                        "
                    >
                        Add to Cart
                    </button>

                    <button
                        type="button"
                        id="ready-close"
                        style="
                            flex:1;
                            padding:13px;
                            background:#E9DFD0;
                            color:#3E3028;
                            border:1px solid #E5DBCE;
                            border-radius:5px;
                            cursor:pointer;
                            font-family:inherit;
                            font-size:13px;
                            font-weight:600;
                        "
                    >
                        Cancel
                    </button>

                </div>

            </div>

        </div>
    `;

    document.body.appendChild(modal);

    let quantity = 1;

    const quantityDisplay =
        modal.querySelector(
            "#ready-quantity"
        );

    const totalDisplay =
        modal.querySelector(
            "#ready-total"
        );

    function updateReadyTotal() {

        quantityDisplay.textContent =
            quantity;

        totalDisplay.textContent =
            `₱${(
                Number(cake.price) *
                quantity
            ).toFixed(2)}`;
    }

    modal.querySelector(
        "#ready-minus"
    ).addEventListener(
        "click",
        () => {

            if (quantity > 1) {

                quantity--;

                updateReadyTotal();
            }
        }
    );

    modal.querySelector(
        "#ready-plus"
    ).addEventListener(
        "click",
        () => {

            const inCart = loadCart()
                .filter(item => !isCustomItem(item) && item.name === cake.name)
                .reduce((sum, item) => sum + Number(item.quantity || 1), 0);

            const hasStock = cake.stock !== null && cake.stock !== undefined;

            const cap = hasStock
                ? Math.min(MAX_PER_CAKE, Number(cake.stock))
                : MAX_PER_CAKE;

            if (quantity + inCart >= cap) {

                alert(
                    (hasStock && Number(cake.stock) < MAX_PER_CAKE
                        ? "Only " + cake.stock + " " + cake.name + " in stock"
                        : "Maximum of " + MAX_PER_CAKE + " per cake in one order") +
                    (inCart > 0 ? " (" + inCart + " already in your cart)." : ".")
                );

                return;
            }

            quantity++;

            updateReadyTotal();
        }
    );

    modal.querySelector(
        "#ready-close"
    ).addEventListener(
        "click",
        () => modal.remove()
    );

    modal.querySelector(
        "#ready-add"
    ).addEventListener(
        "click",
        function () {

            cart = loadCart();

            const inCart = cart
                .filter(item => !isCustomItem(item) && item.name === cake.name)
                .reduce((sum, item) => sum + Number(item.quantity || 1), 0);

            const hasStock = cake.stock !== null && cake.stock !== undefined;

            const cap = hasStock
                ? Math.min(MAX_PER_CAKE, Number(cake.stock))
                : MAX_PER_CAKE;

            if (inCart + quantity > cap) {

                alert(
                    (hasStock && Number(cake.stock) < MAX_PER_CAKE
                        ? "Only " + cake.stock + " " + cake.name + " in stock"
                        : "Maximum of " + MAX_PER_CAKE + " per cake in one order") +
                    " (" + inCart + " already in your cart)."
                );

                return;
            }

            const smallImage =
                (cake.image || "")
                    .startsWith("data:")
                    ? ""
                    : cake.image;

            const existing =
                cart.find(
                    item =>
                        item.type === cake.type &&
                        item.name === cake.name &&
                        item.size === cake.size &&
                        item.flavor === cake.flavor &&
                        item.topping === cake.topping
                );

            if (existing) {

                existing.quantity =
                    Number(
                        existing.quantity || 1
                    ) + quantity;

            } else {

                cart.push({
                    ...cake,
                    image: smallImage,
                    quantity: quantity
                });
            }

            saveCart();
            updateCartCount();

            modal.remove();

            showCartNotification(
                cake.name
            );
        }
    );
}


/* =====================================================
   RECEIPT
===================================================== */

function itemDetailsText(item) {

    return (item.type || "") +
        (
            item.flavor
                ? ` • ${item.flavor}`
                : ""
        ) +
        (
            item.size
                ? ` • ${item.size}`
                : ""
        ) +
        (
            item.color
                ? ` • ${item.color}`
                : ""
        ) +
        (
            item.topping
                ? ` • ${item.topping}`
                : ""
        );
}


function showOrderSuccessModal(
    orderNumber,
    customerName,
    orderNotes
) {

    let orders = [];

    try {

        orders =
            JSON.parse(
                localStorage.getItem(
                    "orders"
                )
            ) || [];

    } catch (e) {

        orders = [];
    }

    const order =
        orders.find(
            o =>
                o.orderNumber ===
                orderNumber
        );

    if (!order) {

        alert(
            "Order details could not be found."
        );

        return;
    }

    const oldModal =
        document.getElementById(
            "receipt-modal"
        );

    if (oldModal) oldModal.remove();

    const items =
        order.items || [];

    const shownName =
        order.customerName ||
        customerName ||
        "Customer";

    const itemsHTML =
        items.map(item => {

            const q =
                Number(
                    item.quantity || 1
                );

            const p =
                Number(
                    item.price || 0
                );

            return `
                <div class="receipt-item">

                    <div style="
                        display:flex;
                        justify-content:space-between;
                        gap:10px;
                        font-size:12px;
                        font-weight:bold;
                        margin-bottom:3px;
                    ">
                        <span>${item.name || "Cake"}</span>
                        <span>× ${q}</span>
                    </div>

                    <div style="
                        font-size:9px;
                        color:#89796B;
                        line-height:1.5;
                        margin-top:3px;
                    ">
                        ${itemDetailsText(item)}
                    </div>

                    ${
                        item.message

                            ? `
                                <div style="
                                    font-size:9px;
                                    color:#89796B;
                                    margin-top:2px;
                                ">
                                    Message:
                                    ${item.message}
                                </div>
                            `

                            : ""
                    }

                </div>
            `;

        }).join("");

    const line =
        (
            label,
            value,
            extra = ""
        ) =>
            `
                <div style="
                    display:flex;
                    justify-content:space-between;
                    gap:15px;
                ">

                    <span>
                        ${label}
                    </span>

                    <span style="
                        text-align:right;
                        ${extra}
                    ">
                        ${value}
                    </span>

                </div>
            `;

    document.body.insertAdjacentHTML(
        "beforeend",
        `
            <div
                id="receipt-modal"
                style="
                    position:fixed;
                    inset:0;
                    background:rgba(62,48,40,.60);
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    padding:20px;
                    z-index:99999;
                    overflow-y:auto;
                "
            >

                <div
                    id="receipt-container"
                    style="
                        width:390px;
                        max-width:100%;
                        background:#F8F5EF;
                        color:#3E3028;
                        border-radius:4px;
                        box-shadow:0 20px 60px rgba(0,0,0,.25);
                        padding:28px 24px;
                        font-family:'Courier New',monospace;
                    "
                >

                    <div style="
                        text-align:center;
                        border-bottom:2px dashed #795548;
                        padding-bottom:18px;
                        margin-bottom:18px;
                    ">

                        <div style="
                            font-family:Georgia,serif;
                            font-size:23px;
                            font-weight:bold;
                            letter-spacing:3px;
                        ">
                            KAIEDEN
                        </div>

                        <div style="
                            font-family:Georgia,serif;
                            font-size:17px;
                            letter-spacing:4px;
                            margin-top:3px;
                            margin-bottom:10px;
                        ">
                            FROSTIQUE
                        </div>

                        <div style="
                            font-size:10px;
                            color:#89796B;
                        ">
                            YOUR IMAGINATION,
                            OUR CREATION
                        </div>

                    </div>

                    <div style="
                        font-size:11px;
                        line-height:1.9;
                        margin-bottom:18px;
                    ">

                        ${line(
                            "ORDER NO.",
                            `<strong>${order.orderNumber}</strong>`
                        )}

                        ${line(
                            "DATE",
                            order.date || ""
                        )}

                        ${line(
                            "CUSTOMER",
                            shownName,
                            "max-width:210px;word-break:break-word;"
                        )}

                        ${line(
                            "STATUS",
                            `<strong style="color:#795548;letter-spacing:1px;">${order.approvalStatus === "Pending Approval" ? "PENDING APPROVAL" : "PENDING"}</strong>`
                        )}

                    </div>

                    <div style="
                        border-top:2px dashed #795548;
                        padding-top:15px;
                    ">

                        <div style="
                            display:flex;
                            justify-content:space-between;
                            font-size:10px;
                            font-weight:bold;
                            letter-spacing:1px;
                            margin-bottom:12px;
                        ">

                            <span>
                                ITEM
                            </span>

                            <span>
                                QTY
                            </span>

                        </div>

                        ${itemsHTML}

                    </div>

                    <div style="
                        border-top:2px dashed #795548;
                        margin-top:18px;
                        padding-top:15px;
                    ">

                        <div style="
                            display:flex;
                            justify-content:space-between;
                            font-size:16px;
                            font-weight:bold;
                        ">

                            <span>
                                ${order.downpayment != null ? (order.paymentMethod === "GCash" ? "AMOUNT PAID" : "DOWNPAYMENT PAID") : "TOTAL"}
                            </span>

                            <span>
                                ₱${Number(
                                    order.downpayment != null ? order.downpayment : (order.total || 0)
                                ).toFixed(2)}
                            </span>

                        </div>

                    </div>

                    ${
                        order.orderNotes

                            ? `
                                <div style="
                                    border-top:1px dashed #89796B;
                                    margin-top:18px;
                                    padding-top:14px;
                                    font-size:10px;
                                    line-height:1.6;
                                ">

                                    <strong>
                                        ORDER NOTES
                                    </strong>

                                    <div style="
                                        margin-top:5px;
                                        color:#89796B;
                                    ">
                                        ${order.orderNotes}
                                    </div>

                                </div>
                            `

                            : ""
                    }

                    <div style="
                        text-align:center;
                        border-top:2px dashed #795548;
                        margin-top:20px;
                        padding-top:18px;
                    ">

                        <div style="
                            font-size:11px;
                            font-weight:bold;
                            margin-bottom:7px;
                        ">
                            THANK YOU FOR YOUR ORDER!
                        </div>

                        <div style="
                            font-size:9px;
                            color:#89796B;
                            line-height:1.6;
                        ">
                            Please keep this receipt
                            <br>
                            for your order reference.
                        </div>

                    </div>

                    <div
                        id="receipt-actions"
                        style="
                            display:flex;
                            gap:10px;
                            margin-top:22px;
                        "
                    >

                        <button
                            type="button"
                            id="print-receipt-btn"
                            style="
                                flex:1;
                                padding:12px 10px;
                                border:none;
                                border-radius:5px;
                                background:#795548;
                                color:#FFF;
                                font-family:inherit;
                                font-size:11px;
                                font-weight:bold;
                                cursor:pointer;
                            "
                        >
                            🖨️ PRINT RECEIPT
                        </button>

                        <button
                            type="button"
                            id="close-receipt-btn"
                            style="
                                flex:1;
                                padding:12px 10px;
                                border:1px solid #E5DBCE;
                                border-radius:5px;
                                background:#E9DFD0;
                                color:#3E3028;
                                font-family:inherit;
                                font-size:11px;
                                font-weight:bold;
                                cursor:pointer;
                            "
                        >
                            CLOSE
                        </button>

                    </div>

                </div>

            </div>
        `
    );

    document.getElementById(
        "close-receipt-btn"
    ).addEventListener(
        "click",
        () => {

            const m =
                document.getElementById(
                    "receipt-modal"
                );

            if (m) m.remove();
        }
    );

    document.getElementById(
        "print-receipt-btn"
    ).addEventListener(
        "click",
        function () {

            const w =
                window.open(
                    "",
                    "_blank",
                    "width=450,height=700"
                );

            if (!w) {

                alert(
                    "Please allow pop-ups to print the receipt."
                );

                return;
            }

            const printItems =
                items.map(item => {

                    const q =
                        Number(
                            item.quantity || 1
                        );

                    const p =
                        Number(
                            item.price || 0
                        );

                    return `
                        <div class="item">

                            <div class="item-row">
                                <span class="item-name">${item.name || "Cake"}</span>
                                <span>× ${q}</span>
                            </div>

                            <div class="item-details">
                                ${itemDetailsText(item)}
                            </div>

                            ${
                                item.message

                                    ? `
                                        <div class="item-details">
                                            Message:
                                            ${item.message}
                                        </div>
                                    `

                                    : ""
                            }

                        </div>
                    `;

                }).join("");

            w.document.open();

            w.document.write(
                `<!DOCTYPE html>
<html>
<head>

<title>
    ${order.orderNumber} - Receipt
</title>

<meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
>

<style>

* {
    box-sizing:border-box;
}

html,
body {
    margin:0;
    padding:0;
    background:#fff;
    color:#000;
}

body {
    font-family:"Courier New",monospace;
}

.receipt {
    width:80mm;
    max-width:80mm;
    margin:0 auto;
    padding:5mm 3mm;
}

.receipt-header {
    text-align:center;
    padding-bottom:4mm;
    margin-bottom:4mm;
    border-bottom:1px dashed #000;
}

.brand {
    font-family:Georgia,serif;
    font-size:18px;
    font-weight:bold;
    letter-spacing:2px;
}

.brand-sub {
    font-family:Georgia,serif;
    font-size:13px;
    letter-spacing:2px;
    margin-top:2px;
}

.tagline {
    font-size:8px;
    margin-top:3mm;
}

.info {
    font-size:9px;
    line-height:1.7;
    margin-bottom:4mm;
}

.info-row {
    display:flex;
    justify-content:space-between;
    gap:5px;
}

.items {
    border-top:1px dashed #000;
    padding-top:3mm;
}

.items-header {
    display:flex;
    justify-content:space-between;
    font-size:9px;
    font-weight:bold;
    margin-bottom:3mm;
}

.item {
    margin-bottom:3mm;
}

.item-name {
    font-size:9px;
    font-weight:bold;
}

.item-row {
    display:flex;
    justify-content:space-between;
    font-size:9px;
    margin-top:1mm;
}

.item-details {
    font-size:7.5px;
    line-height:1.4;
    margin-top:1mm;
}

.total {
    border-top:1px dashed #000;
    margin-top:3mm;
    padding-top:3mm;
    display:flex;
    justify-content:space-between;
    font-size:12px;
    font-weight:bold;
}

.notes {
    border-top:1px dashed #000;
    margin-top:4mm;
    padding-top:3mm;
    font-size:8px;
    line-height:1.5;
}

.thanks {
    border-top:1px dashed #000;
    margin-top:4mm;
    padding-top:4mm;
    text-align:center;
    font-size:8px;
    line-height:1.5;
}

@page {
    size:80mm auto;
    margin:0;
}

@media print {

    html,
    body {
        width:80mm;
        margin:0;
        padding:0;
    }

    .receipt {
        width:80mm;
        max-width:80mm;
    }

}

</style>

</head>

<body>

<div class="receipt">

    <div class="receipt-header">

        <div class="brand">
            KAIEDEN
        </div>

        <div class="brand-sub">
            FROSTIQUE
        </div>

        <div class="tagline">
            YOUR IMAGINATION,
            OUR CREATION
        </div>

    </div>

    <div class="info">

        <div class="info-row">
            <span>ORDER NO.</span>
            <strong>
                ${order.orderNumber}
            </strong>
        </div>

        <div class="info-row">
            <span>DATE</span>
            <span>
                ${order.date || ""}
            </span>
        </div>

        <div class="info-row">
            <span>CUSTOMER</span>
            <span>
                ${shownName}
            </span>
        </div>

        <div class="info-row">
            <span>STATUS</span>
            <strong>
                ${order.approvalStatus === "Pending Approval" ? "PENDING APPROVAL" : "PENDING"}
            </strong>
        </div>

        ${order.contactNumber ? `
        <div class="info-row">
            <span>CONTACT NO.</span>
            <span>${order.contactNumber}</span>
        </div>` : ""}

        ${order.paymentMethod ? `
        <div class="info-row">
            <span>PAYMENT</span>
            <span>${order.paymentMethod === "GCash" ? "GCash (full payment)" : "Cash (downpayment)"}</span>
        </div>` : ""}

        ${order.gcashReference ? `
        <div class="info-row">
            <span>REFERENCE NO.</span>
            <span>${order.gcashReference}</span>
        </div>` : ""}

    </div>

    <div class="items">

        <div class="items-header">
            <span>ITEM</span>
            <span>QTY</span>
        </div>

        ${printItems}

    </div>

    <div class="total">

        <span>
            ${order.downpayment != null ? (order.paymentMethod === "GCash" ? "AMOUNT PAID" : "DOWNPAYMENT PAID") : "TOTAL"}
        </span>

        <span>
            ₱${Number(
                order.downpayment != null ? order.downpayment : (order.total || 0)
            ).toFixed(2)}
        </span>

    </div>

    ${
        order.orderNotes

            ? `
                <div class="notes">

                    <strong>
                        ORDER NOTES
                    </strong>

                    <br>

                    ${order.orderNotes}

                </div>
            `

            : ""
    }

    <div class="thanks">

        <strong>
            THANK YOU FOR YOUR ORDER!
        </strong>

        <br>
        <br>

        Please keep this receipt
        for your order reference.

        <br>
        <br>

        KAIEDEN FROSTIQUE

    </div>

</div>

</body>
</html>`
            );

            w.document.close();
            w.focus();

            setTimeout(
                () => w.print(),
                500
            );
        }
    );
}


/* =====================================================
   CHECKOUT
===================================================== */

function setupCheckout() {

    const checkoutButton =
        document.getElementById(
            "checkout"
        );

    if (!checkoutButton) return;

    checkoutButton.addEventListener(
        "click",
        async function () {

            cart = loadCart();

            if (cart.length === 0) {

                alert(
                    "Your cart is empty."
                );

                return;
            }

            await syncCartStock();

            cart = loadCart();

            const soldOut = cart.filter(
                i => stockKnown(i) && Number(i.stock) <= 0
            );

            if (soldOut.length > 0) {

                alert(
                    soldOut.map(i => i.name).join(", ") +
                    (soldOut.length > 1 ? " are" : " is") +
                    " out of stock. Please remove " +
                    (soldOut.length > 1 ? "them" : "it") +
                    " from your cart to continue."
                );

                displayCart();

                return;
            }

            openCheckoutModal();
        }
    );
}


function openCheckoutModal() {

    const old =
        document.getElementById(
            "checkout-modal"
        );

    if (old) old.remove();

    const totalAmount =
        cart.reduce(
            (t, i) =>
                t +
                Number(i.price || 0) *
                Number(i.quantity || 1),
            0
        );

    const modal =
        document.createElement("div");

    modal.id =
        "checkout-modal";

    const label = `
        display:block;
        color:#3E3028;
        font-size:13px;
        font-weight:600;
        margin-bottom:7px;
    `;

    const field = `
        width:100%;
        padding:12px;
        border:1px solid #E5DBCE;
        border-radius:5px;
        background:#FFF;
        color:#3E3028;
        font-family:inherit;
        outline:none;
    `;

    modal.innerHTML = `
        <div style="
            position:fixed;
            inset:0;
            background:rgba(62,48,40,.60);
            display:flex;
            align-items:center;
            justify-content:center;
            padding:20px;
            z-index:9998;
            overflow-y:auto;
        ">

            <div style="
                width:470px;
                max-width:100%;
                background:#F8F5EF;
                border:1px solid #E5DBCE;
                border-radius:10px;
                padding:28px;
                box-shadow:0 20px 60px rgba(0,0,0,.22);
            ">

                <h2 style="
                    font-family:Georgia,serif;
                    font-size:28px;
                    color:#3E3028;
                    margin-bottom:20px;
                ">
                    Review My Order
                </h2>

                <label style="${label}">
                    Customer Name *
                </label>

                <input
                    id="checkout-customer-name"
                    type="text"
                    placeholder="Enter your name"
                    style="${field}margin-bottom:17px;"
                >

                <label style="${label}">
                    Message / Request / Order Notes
                    <span style="
                        color:#89796B;
                        font-weight:400;
                    ">
                        (Optional)
                    </span>
                </label>

                <textarea
                    id="checkout-order-notes"
                    rows="4"
                    placeholder="Any special request?"
                    style="${field}resize:vertical;margin-bottom:20px;"
                ></textarea>

                <div style="
                    border-top:1px solid #E5DBCE;
                    padding-top:16px;
                ">

                    <div style="
                        font-family:Georgia,serif;
                        font-size:18px;
                        color:#3E3028;
                        margin-bottom:12px;
                    ">
                        Order Summary
                    </div>

                    <div style="
                        max-height:190px;
                        overflow-y:auto;
                        font-size:12px;
                        color:#89796B;
                    ">

                        ${cart.map(
                            item => `
                                <div style="
                                    display:flex;
                                    justify-content:space-between;
                                    gap:10px;
                                    margin-bottom:9px;
                                ">

                                    <span>
                                        ${item.name || "Cake"}
                                        ×
                                        ${item.quantity || 1}
                                    </span>

                                    <strong style="
                                        color:#3E3028;
                                    ">
                                        ₱${(
                                            Number(item.price || 0) *
                                            Number(item.quantity || 1)
                                        ).toFixed(2)}
                                    </strong>

                                </div>
                            `
                        ).join("")}

                    </div>

                    <div style="
                        border-top:1px solid #E5DBCE;
                        margin-top:12px;
                        padding-top:14px;
                        display:flex;
                        justify-content:space-between;
                        color:#3E3028;
                        font-size:17px;
                        font-weight:bold;
                    ">

                        <span>
                            Total
                        </span>

                        <span>
                            ₱${totalAmount.toFixed(2)}
                        </span>

                    </div>

                </div>

                <div style="
                    display:flex;
                    gap:10px;
                    margin-top:22px;
                ">

                    <button
                        type="button"
                        id="place-order-btn"
                        class="btn"
                        style="
                            flex:1;
                            margin-top:0;
                        "
                    >
                        Place Order
                    </button>

                    <button
                        type="button"
                        id="cancel-checkout-btn"
                        style="
                            flex:1;
                            padding:13px;
                            background:#E9DFD0;
                            color:#3E3028;
                            border:1px solid #E5DBCE;
                            border-radius:5px;
                            font-family:inherit;
                            font-size:13px;
                            font-weight:600;
                            cursor:pointer;
                        "
                    >
                        Cancel
                    </button>

                </div>

            </div>

        </div>
    `;

    document.body.appendChild(modal);

    document.getElementById(
        "cancel-checkout-btn"
    ).addEventListener(
        "click",
        () => modal.remove()
    );


    /* =================================================
       PLACE ORDER
    ================================================= */

    document.getElementById(
        "place-order-btn"
    ).addEventListener(
        "click",
        async function () {

            const button = this;

            const customerName =
                document.getElementById(
                    "checkout-customer-name"
                ).value.trim();

            const orderNotes =
                document.getElementById(
                    "checkout-order-notes"
                ).value.trim();

            if (!customerName) {

                alert(
                    "Please enter your name."
                );

                return;
            }

            const orderNumber =
                "KF-" + Date.now();

            const order = {

                orderNumber:
                    orderNumber,

                customerName:
                    customerName,

                orderNotes:
                    orderNotes,

                details:
                    "Customer order",

                items:
                    [...cart],

                total:
                    totalAmount,

                date:
                    new Date().toLocaleString(
                        "en-PH"
                    ),

                status:
                    "Pending"
            };

            const formData =
                new FormData();

            formData.append(
                "order_number",
                order.orderNumber
            );

            formData.append(
                "customer_name",
                order.customerName
            );

            formData.append(
                "order_notes",
                order.orderNotes
            );

            formData.append(
                "items",
                JSON.stringify(
                    order.items
                )
            );

            formData.append(
                "total",
                order.total
            );


            /* Disable button while saving */

            button.disabled = true;

            button.textContent =
                "Placing Order...";

            button.style.opacity =
                "0.7";

            button.style.cursor =
                "not-allowed";


            try {

                const response =
                    await fetch(
                        "API/save_order.php",
                        {
                            method: "POST",
                            body: formData
                        }
                    );


                /*
                 * Read response as text first.
                 * This prevents JSON parsing errors
                 * from hiding the real PHP error.
                 */

                const responseText =
                    await response.text();

                console.log(
                    "SAVE ORDER RESPONSE:",
                    responseText
                );


                let result;

                try {

                    result =
                        JSON.parse(
                            responseText
                        );

                } catch (jsonError) {

                    console.error(
                        "Invalid JSON from server:",
                        responseText
                    );

                    alert(
                        "The server returned an invalid response.\n\n" +
                        responseText
                    );

                    button.disabled = false;

                    button.textContent =
                        "Place Order";

                    button.style.opacity =
                        "1";

                    button.style.cursor =
                        "pointer";

                    return;
                }


                if (!result.success) {

                    alert(
                        result.message ||
                        "Failed to save order."
                    );

                    button.disabled = false;

                    button.textContent =
                        "Place Order";

                    button.style.opacity =
                        "1";

                    button.style.cursor =
                        "pointer";

                    return;
                }


                /* =====================================
                   SAVE ORDER LOCALLY FOR RECEIPT
                ===================================== */

                let orders = [];

                try {

                    orders =
                        JSON.parse(
                            localStorage.getItem(
                                "orders"
                            )
                        ) || [];

                } catch (e) {

                    orders = [];
                }

                orders.push(order);

                try {

                    localStorage.setItem(
                        "orders",
                        JSON.stringify(
                            orders
                        )
                    );

                } catch (e) {

                    console.error(
                        "Could not save order locally:",
                        e
                    );
                }


                /* =====================================
                   CLEAR CART
                ===================================== */

                cart = [];

                saveCart();

                updateCartCount();

                displayCart();

                modal.remove();


                /* =====================================
                   SHOW RECEIPT
                ===================================== */

                showOrderSuccessModal(
                    orderNumber,
                    customerName,
                    orderNotes
                );

            } catch (error) {

                console.error(
                    "Order save error:",
                    error
                );

                alert(
                    "Unable to connect to the server. Please try again."
                );

                button.disabled = false;

                button.textContent =
                    "Place Order";

                button.style.opacity =
                    "1";

                button.style.cursor =
                    "pointer";
            }

        }
    );
}


/* =====================================================
   SEARCH
===================================================== */

function setupSearch() {

    const searchInput =
        document.getElementById(
            "search"
        );

    if (!searchInput) return;

    searchInput.addEventListener(
        "input",
        function () {

            const value =
                this.value
                    .toLowerCase()
                    .trim();

            document
                .querySelectorAll(".feature")
                .forEach(card => {

                    card.style.display =
                        card.textContent
                            .toLowerCase()
                            .includes(value)
                            ? ""
                            : "none";

                });
        }
    );
}


/* =====================================================
   DOM READY
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        cart = loadCart();

        updateCartCount();

        displayCart();

        syncCartStock();

        if (document.getElementById("cart-items")) {
            setInterval(syncCartStock, 20000);
        }

        setupCustomCake();

        setupReadyMadeCakes();

        setupCheckout();

        setupSearch();

    }
);