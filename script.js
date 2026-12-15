// Coffee Lovers - menu filter, cart and toast
(function () {
    'use strict';

    var cart = [];
    var toastTimer = null;

    var cartModal = document.getElementById('cartModal');
    var cartItems = document.getElementById('cartItems');
    var cartTotal = document.getElementById('cartTotal');
    var cartCount = document.getElementById('cartCount');
    var toast = document.getElementById('toast');
    var tabs = document.querySelectorAll('.tab-btn');
    var cards = document.querySelectorAll('.menu-card');

    function money(n) {
        return n + ' EGP';
    }

    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.remove('show');
        }, 2200);
    }

    function renderCart() {
        cartItems.innerHTML = '';

        if (cart.length === 0) {
            var empty = document.createElement('p');
            empty.className = 'menu-desc';
            empty.textContent = 'Your cart is empty.';
            cartItems.appendChild(empty);
        } else {
            cart.forEach(function (item, i) {
                var row = document.createElement('div');
                row.className = 'cart-item';

                var label = document.createElement('span');
                label.textContent = item.name + ' \u00d7 ' + item.qty;

                var right = document.createElement('span');
                right.className = 'price';
                right.textContent = money(item.price * item.qty);

                var remove = document.createElement('button');
                remove.type = 'button';
                remove.className = 'close-cart';
                remove.setAttribute('aria-label', 'Remove ' + item.name);
                remove.textContent = '\u00d7';
                remove.addEventListener('click', function () {
                    cart.splice(i, 1);
                    renderCart();
                });

                right.appendChild(document.createTextNode(' '));
                right.appendChild(remove);
                row.appendChild(label);
                row.appendChild(right);
                cartItems.appendChild(row);
            });
        }

        var total = cart.reduce(function (sum, item) {
            return sum + item.price * item.qty;
        }, 0);
        cartTotal.textContent = money(total);

        var count = cart.reduce(function (sum, item) {
            return sum + item.qty;
        }, 0);
        cartCount.textContent = '(' + count + ')';
    }

    function addToCart(name, price) {
        var found = cart.filter(function (item) {
            return item.name === name;
        })[0];

        if (found) {
            found.qty += 1;
        } else {
            cart.push({ name: name, price: price, qty: 1 });
        }

        renderCart();
        if (!cartModal.classList.contains('open')) {
            showToast(name + ' added to your cart');
        }
    }

    function openCart() {
        cartModal.classList.add('open');
    }

    function closeCart() {
        cartModal.classList.remove('open');
    }

    // Menu filtering
    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) {
                t.classList.remove('active');
            });
            tab.classList.add('active');

            var filter = tab.getAttribute('data-filter');
            cards.forEach(function (card) {
                var show = filter === 'all' || card.getAttribute('data-category') === filter;
                card.style.display = show ? 'flex' : 'none';
            });
        });
    });

    // Add to cart
    document.querySelectorAll('.add-btn[data-name]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            addToCart(btn.getAttribute('data-name'), Number(btn.getAttribute('data-price')));
        });
    });

    // Cart open / close
    document.getElementById('cartBtn').addEventListener('click', openCart);
    document.getElementById('closeCart').addEventListener('click', closeCart);

    document.getElementById('checkoutBtn').addEventListener('click', function () {
        if (cart.length === 0) {
            showToast('Your cart is empty');
            return;
        }
        showToast('This is a demo menu, nothing was charged');
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeCart();
        }
    });

    document.addEventListener('click', function (e) {
        if (cartModal.classList.contains('open') &&
            !cartModal.contains(e.target) &&
            !document.getElementById('cartBtn').contains(e.target)) {
            closeCart();
        }
    });

    renderCart();
})();
