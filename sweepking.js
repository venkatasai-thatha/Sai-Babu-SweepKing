
        
        /* ===== PRODUCTS ===== */
        var products = [
            {
                id: 1,
                name: 'Barmalu',
                type: 'indoor',
                image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=700&q=80',
                desc: 'Traditional handwoven coconut fiber broom. Perfect for smooth indoor floors.',
                price: 149,
                old: 199,
                badge: 'Bestseller',
                stars: 5
            },
            {
                id: 2,
                name: 'Hasthalu',
                type: 'outdoor',
                image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=700&q=80',
                desc: 'Heavy-duty bamboo bristle broom for courtyards, roads, and rough surfaces.',
                price: 199,
                old: 250,
                badge: 'Popular',
                stars: 5
            },
            {
                id: 3,
                name: 'Karra Chipiri',
                type: 'indoor',
                image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=700&q=80',
                desc: 'Ultra-soft bristles for marble, tiles, and wooden floors. Zero scratches guaranteed.',
                price: 249,
                old: 320,
                badge: 'Premium',
                stars: 5
            },
            {
                id: 4,
                name: 'Garden Rake Broom',
                type: 'outdoor',
                image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=80',
                desc: 'Wide rake broom for leaves, grass clippings, and garden waste with ease.',
                price: 179,
                old: 229,
                badge: null,
                stars: 4
            },
            {
                id: 5,
                name: 'Long Handle Broom',
                type: 'premium',
                image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=700&q=80',
                desc: 'Extra-long ergonomic handle ideal for seniors and large floor areas.',
                price: 299,
                old: 399,
                badge: 'New',
                stars: 5
            },
            {
                id: 6,
                name: 'Mini Table Broom',
                type: 'indoor',
                image: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=700&q=80',
                desc: 'Compact broom and dustpan set. Great for desks, kitchens, and small spaces.',
                price: 99,
                old: 129,
                badge: null,
                stars: 4
            },
            {
                id: 7,
                name: 'Industrial Heavy Broom',
                type: 'outdoor',
                image: 'https://images.unsplash.com/photo-1603712725038-e9334ae8f39f?auto=format&fit=crop&w=700&q=80',
                desc: 'Built for hotels, warehouses, and large commercial spaces. Heavy-duty performance.',
                price: 449,
                old: 599,
                badge: 'Pro',
                stars: 5
            },
            {
                id: 8,
                name: 'Royal Gold Broom',
                type: 'premium',
                image: 'https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=700&q=80',
                desc: 'Luxury broom with golden fiber and a premium teak wood handle. Top of the range.',
                price: 599,
                old: 799,
                badge: 'Luxury',
                stars: 5
            }
        ];

        var cart = [];
        var WA_NUMBER = '916302957498';

        /* ===== STARS ===== */
        function starHTML(n) {
            var s = '';
            for (var i = 1; i <= 5; i++) {
                s += (i <= n) ? '&#9733;' : '&#9734;';
            }
            return s;
        }

        /* ===== RENDER PRODUCTS ===== */
        function renderProducts(filter) {
            filter = filter || 'all';
            var grid = document.getElementById('productsGrid');
            var list = [];
            for (var i = 0; i < products.length; i++) {
                if (filter === 'all' || products[i].type === filter) {
                    list.push(products[i]);
                }
            }
            var html = '';
            for (var j = 0; j < list.length; j++) {
                var p = list[j];
                html += '<div class="col-12 col-sm-6 col-lg-4 col-xl-3 reveal">';
                html += '<div class="product-card h-100">';
                if (p.badge) {
                    html += '<div class="product-badge">' + p.badge + '</div>';
                }
                html += '<div class="product-img-wrap"><img class="product-img" src="' + p.image + '" alt="' + p.name + '"></div>';
                html += '<div class="product-info">';
                html += '<div class="product-stars">' + starHTML(p.stars) + '</div>';
                html += '<div class="product-type">' + p.type + ' collection</div>';
                html += '<div class="product-name">' + p.name + '</div>';
                html += '<div class="product-desc">' + p.desc + '</div>';
                html += '<div class="product-footer">';
                html += '<div class="product-price">&#8377;' + p.price + ' <s>&#8377;' + p.old + '</s></div>';
                html += '<button class="add-cart-btn" onclick="addToCart(' + p.id + ')">+ Add to Cart</button>';
                html += '</div></div></div></div>';
            }
            grid.innerHTML = html;
            observeReveal();
        }

        /* ===== FILTER ===== */
        function filterProducts(type, btn) {
            var tabs = document.querySelectorAll('.filter-tab');
            for (var i = 0; i < tabs.length; i++) {
                tabs[i].classList.remove('active');
            }
            btn.classList.add('active');
            renderProducts(type);
        }

        /* ===== ADD TO CART ===== */
        function addToCart(id) {
            var found = null;
            for (var i = 0; i < products.length; i++) {
                if (products[i].id === id) {
                    found = products[i];
                    break;
                }
            }
            if (!found) {
                return;
            }
            var inCart = false;
            for (var j = 0; j < cart.length; j++) {
                if (cart[j].id === id) {
                    cart[j].qty++;
                    inCart = true;
                    break;
                }
            }
            if (!inCart) {
                cart.push({
                    id: found.id,
                    name: found.name,
                    image: found.image,
                    price: found.price,
                    qty: 1
                });
            }
            updateCartCount();
            showToast('Added: ' + found.name);
        }

        /* ===== CART COUNT ===== */
        function updateCartCount() {
            var n = 0;
            for (var i = 0; i < cart.length; i++) {
                n += cart[i].qty;
            }
            document.getElementById('cartCount').textContent = n;
        }

        /* ===== OPEN / CLOSE CART ===== */
        function openCart() {
            renderCart();
            document.getElementById('cartModal').classList.add('open');
            document.body.style.overflow = 'hidden';
        }

        function closeCart() {
            document.getElementById('cartModal').classList.remove('open');
            document.body.style.overflow = '';
        }

        /* ===== RENDER CART ===== */
        function renderCart() {
            var listEl = document.getElementById('cartItemsList');
            var totalEl = document.getElementById('cartTotalPrice');
            var waBtn = document.getElementById('whatsappBtn');

            if (cart.length === 0) {
                listEl.innerHTML = '<div class="empty-cart">Your cart is empty!<br><small>Add some products first.</small></div>';
                totalEl.innerHTML = '&#8377;0';
                waBtn.disabled = true;
                return;
            }

            waBtn.disabled = false;
            var html = '';
            var total = 0;

            for (var i = 0; i < cart.length; i++) {
                var it = cart[i];
                var sub = it.price * it.qty;
                total += sub;
                html += '<div class="cart-item">';
                html += '<div class="cart-item-left">';
                html += '<img class="cart-item-img" src="' + it.image + '" alt="' + it.name + '">';
                html += '<div>';
                html += '<div class="cart-item-name">' + it.name + '</div>';
                html += '<div class="cart-item-price-tag">&#8377;' + it.price + ' x' + it.qty + ' = &#8377;' + sub + '</div>';
                html += '</div></div>';
                html += '<div class="cart-item-right">';
                html += '<button class="qty-btn" onclick="changeQty(' + it.id + ',-1)">&#8722;</button>';
                html += '<span class="qty-num">' + it.qty + '</span>';
                html += '<button class="qty-btn" onclick="changeQty(' + it.id + ',1)">+</button>';
                html += '<button class="remove-btn" onclick="removeItem(' + it.id + ')" title="Remove">&#128465;</button>';
                html += '</div></div>';
            }

            listEl.innerHTML = html;
            totalEl.innerHTML = '&#8377;' + total;
        }

        /* ===== CHANGE QTY ===== */
        function changeQty(id, delta) {
            for (var i = 0; i < cart.length; i++) {
                if (cart[i].id === id) {
                    cart[i].qty += delta;
                    if (cart[i].qty <= 0) {
                        cart.splice(i, 1);
                    }
                    break;
                }
            }
            updateCartCount();
            renderCart();
        }

        /* ===== REMOVE ITEM ===== */
        function removeItem(id) {
            for (var i = 0; i < cart.length; i++) {
                if (cart[i].id === id) {
                    cart.splice(i, 1);
                    break;
                }
            }
            updateCartCount();
            renderCart();
        }

        /* ===== SEND CART TO WHATSAPP ===== */
        function sendToWhatsapp() {
            if (cart.length === 0) {
                return;
            }
            var total = 0;
            var msg = 'SweepKing Order Request\n';
            msg += '-----------------------------\n';
            for (var i = 0; i < cart.length; i++) {
                var it = cart[i];
                var sub = it.price * it.qty;
                total += sub;
                msg += it.name + ' x' + it.qty + ' = Rs.' + sub + '\n';
            }
            msg += '-----------------------------\n';
            msg += 'Total: Rs.' + total + '\n\n';
            msg += 'Please confirm my order. Thank you!';
            window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg), '_blank');
        }

        /* ===== CONTACT FORM => WHATSAPP ===== */
        function submitForm() {
            var name = document.getElementById('formName').value.trim();
            var phone = document.getElementById('formPhone').value.trim();
            var product = document.getElementById('formProduct').value.trim();
            var message = document.getElementById('formMessage').value.trim();

            if (!name) {
                showToast('Please enter your name!');
                document.getElementById('formName').focus();
                return;
            }
            if (!phone) {
                showToast('Please enter your phone number!');
                document.getElementById('formPhone').focus();
                return;
            }

            var msg = 'Hello SweepKing!\n\n';
            msg += 'Name: ' + name + '\n';
            msg += 'Phone: ' + phone + '\n';
            if (product) {
                msg += 'Interested In: ' + product + '\n';
            }
            if (message) {
                msg += 'Message: ' + message + '\n';
            }
            msg += '\n-- Sent from SweepKing Website --';

            window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg), '_blank');

            document.getElementById('formName').value = '';
            document.getElementById('formPhone').value = '';
            document.getElementById('formProduct').value = '';
            document.getElementById('formMessage').value = '';

            showToast('Message sent to WhatsApp successfully!');
        }

        /* ===== TOAST ===== */
        function showToast(msg) {
            var t = document.getElementById('toast');
            t.textContent = msg;
            t.classList.add('show');
            setTimeout(function() {
                t.classList.remove('show');
            }, 2800);
        }

        /* ===== HAMBURGER ===== */
        function toggleMenu() {
            document.getElementById('mobileNav').classList.toggle('open');
        }

        function closeMenu() {
            document.getElementById('mobileNav').classList.remove('open');
        }

        /* ===== SCROLL REVEAL ===== */
        function observeReveal() {
            var els = document.querySelectorAll('.reveal:not(.visible)');
            if (!window.IntersectionObserver) {
                for (var i = 0; i < els.length; i++) {
                    els[i].classList.add('visible');
                }
                return;
            }
            var obs = new IntersectionObserver(function(entries) {
                for (var i = 0; i < entries.length; i++) {
                    if (entries[i].isIntersecting) {
                        (function(el, delay) {
                            setTimeout(function() {
                                el.classList.add('visible');
                            }, delay);
                        })(entries[i].target, i * 70);
                        obs.unobserve(entries[i].target);
                    }
                }
            }, {
                threshold: 0.1
            });
            for (var j = 0; j < els.length; j++) {
                obs.observe(els[j]);
            }
        }

        /* ===== NAVBAR SCROLL ===== */
        window.addEventListener('scroll', function() {
            var nav = document.getElementById('navbar');
            nav.style.background = window.scrollY > 60 ?
                'rgba(181,90,8,0.99)' :
                'rgba(232,118,10,0.97)';
        });

        /* ===== CLOSE MODAL ON OUTSIDE CLICK ===== */
        document.getElementById('cartModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeCart();
            }
        });



        /* ===== CLOSE MODAL WITH ESC KEY ===== */
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeCart();
                closeMenu();
            }
        });

        /* ===== INIT ===== */
        renderProducts('all');
        observeReveal();
    
    