$(document).ready(function () {

    let cart = {};

    function formatFCFA(amount) {
        return amount + " FCFA";
    }

    function renderCart() {

        let container = $("#order-items");
        container.empty();

        let grandTotal = 0;

        let hasItems = Object.keys(cart).length > 0;

        if (!hasItems) {
            container.html('<p class="empty-cart">No items added yet.</p>');
            $("#grand-total").text("0 FCFA");
            return;
        }

        $.each(cart, function (id, item) {

            let subtotal = item.price * item.qty;
            grandTotal += subtotal;

            container.append(`
                <div class="cart-item">
                    <p><strong>${item.name}</strong></p>
                    <p>Qty: ${item.qty}</p>
                    <p>Subtotal: ${subtotal} FCFA</p>
                </div>
            `);

        });

        $("#grand-total").text(grandTotal + " FCFA");
    }

    function addToCart(item) {

        if (cart[item.id]) {
            cart[item.id].qty += 1;
        } else {
            cart[item.id] = {
                name: item.name,
                price: item.price,
                qty: 1
            };
        }

        renderCart();
    }

    function loadMenu() {

        $.ajax({
            url: "menu.json",
            method: "GET",
            dataType: "json",

            success: function (data) {

                let grid = $("#menu-grid");
                grid.empty();

                data.forEach(item => {

                    let card = `
                        <div class="menu-card">
                            <img src="${item.image}" alt="${item.name}">
                            <div class="menu-card-content">
                                <h3>${item.name}</h3>
                                <p>${item.price} FCFA</p>
                                <button class="add-btn" data-id="${item.id}">
                                    Add To Order
                                </button>
                            </div>
                        </div>
                    `;

                    grid.append(card);
                });

                $(".add-btn").click(function () {

                    let id = $(this).data("id");
                    let item = data.find(d => d.id == id);

                    addToCart(item);
                });

            },

            error: function () {
                $("#error-message").text(
                    "Unable to load menu items. Please try again later."
                );
            }
        });
    }

    if ($("#menu-grid").length) {
        loadMenu();
    }
// CHECKOUT BUTTON CLICK
$("#checkout-btn").click(function () {

    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Show modal
    $("#checkout-modal").css("display", "flex");

    // Reset cart
    cart = {};
    renderCart();
});

// CLOSE MODAL
$("#close-modal").click(function () {
    $("#checkout-modal").hide();
});

// CLICK OUTSIDE MODAL CLOSE
$("#checkout-modal").click(function (e) {
    if (e.target.id === "checkout-modal") {
        $("#checkout-modal").hide();
    }
});
});