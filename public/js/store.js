/* NOIR ATELIER shared store — cart, wishlist, money, toasts.
   Cart and wishlist persist in localStorage so every page stays in sync. */
(function () {
  'use strict';

  var CART_KEY = 'noir.cart.v1';
  var WISH_KEY = 'noir.wish.v1';

  var cart = new Map();
  var saved = new Set();
  var listeners = [];

  try {
    var storedCart = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
    Object.keys(storedCart).forEach(function (id) {
      var qty = Number(storedCart[id]);
      if (qty > 0) cart.set(id, qty);
    });
  } catch (err) {}

  try {
    var storedWish = JSON.parse(localStorage.getItem(WISH_KEY) || '[]');
    if (Array.isArray(storedWish)) storedWish.forEach(function (id) { saved.add(id); });
  } catch (err) {}

  function persist() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(Object.fromEntries(cart)));
      localStorage.setItem(WISH_KEY, JSON.stringify(Array.from(saved)));
    } catch (err) {}
  }

  function catalogue() { return Array.isArray(window.PRODUCTS) ? window.PRODUCTS : []; }
  function find(id) { return catalogue().filter(function (p) { return p.id === id; })[0]; }
  function money(n) {
    if (n === null || n === undefined || isNaN(n)) return '';
    return '৳' + Number(n).toLocaleString('en-US');
  }
  function count() {
    var total = 0;
    cart.forEach(function (qty) { total += qty; });
    return total;
  }
  function subtotal() {
    var total = 0;
    cart.forEach(function (qty, id) {
      var p = find(id);
      if (p) total += p.price * qty;
    });
    return total;
  }
  function entries() {
    var list = [];
    cart.forEach(function (qty, id) {
      var p = find(id);
      if (p) list.push(Object.assign({}, p, { qty: qty }));
    });
    return list;
  }

  function notify() {
    listeners.forEach(function (fn) { fn(); });
    renderCartUI();
  }

  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._toastTimer);
    el._toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2800);
  }

  function add(id, qty) {
    var p = find(id);
    if (!p) return;
    qty = qty || 1;
    cart.set(id, (cart.get(id) || 0) + qty);
    persist();
    notify();
    toast(p.title + ' added to your bag');
  }

  function setQty(id, qty) {
    if (qty <= 0) cart.delete(id); else cart.set(id, qty);
    persist();
    notify();
  }

  function removeItem(id) {
    cart.delete(id);
    persist();
    notify();
  }

  function clearCart() {
    cart.clear();
    persist();
    notify();
  }

  function isSaved(id) { return saved.has(id); }

  function toggleWish(id) {
    var added;
    if (saved.has(id)) { saved.delete(id); added = false; }
    else { saved.add(id); added = true; }
    persist();
    syncWish();
    toast(added ? 'Saved for later' : 'Removed from saved');
    return added;
  }

  function syncWish() {
    document.querySelectorAll('[data-wish-badge]').forEach(function (badge) {
      badge.textContent = saved.size;
      badge.classList.toggle('hidden', saved.size === 0);
    });
    document.querySelectorAll('[data-wish]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', saved.has(btn.getAttribute('data-wish')) ? 'true' : 'false');
    });
  }

  function rowHTML(p) {
    return '' +
      '<div class="flex gap-4 border-b border-white/10 py-5 last:border-0">' +
        '<img src="' + p.img + '" alt="' + p.title + '" class="h-[96px] w-[76px] object-cover">' +
        '<div class="min-w-0 flex-1">' +
          '<div class="flex items-start justify-between gap-3">' +
            '<div class="min-w-0">' +
              '<p class="text-[9px] uppercase tracking-[0.24em] text-muted">' + p.brand + '</p>' +
              '<p class="mt-1 font-display text-[17px] leading-tight">' + p.title + '</p>' +
            '</div>' +
            '<button type="button" data-remove="' + p.id + '" aria-label="Remove ' + p.title + '" class="text-muted transition hover:text-ivory">' +
              '<i data-lucide="x" class="h-3.5 w-3.5"></i>' +
            '</button>' +
          '</div>' +
          '<div class="mt-3 flex items-center justify-between">' +
            '<div class="flex items-center gap-3 text-[11px] text-ivory/70">' +
              '<button type="button" data-dec="' + p.id + '" aria-label="Decrease quantity" class="transition hover:text-gold">−</button>' +
              '<span class="min-w-4 text-center tabular-nums">' + p.qty + '</span>' +
              '<button type="button" data-inc="' + p.id + '" aria-label="Increase quantity" class="transition hover:text-gold">+</button>' +
            '</div>' +
            '<span class="text-[12px] tracking-[0.06em] text-gold">' + money(p.price * p.qty) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  var EMPTY_HTML = '' +
    '<div class="flex h-full flex-col items-center justify-center py-20 text-center">' +
      '<i data-lucide="shopping-bag" class="h-7 w-7 text-muted"></i>' +
      '<p class="mt-6 font-display text-[26px]">Your bag is empty</p>' +
      '<p class="mt-2 max-w-[28ch] text-[11px] leading-relaxed text-muted">Saved pieces stay here for thirty days. Take your time.</p>' +
      '<a href="/#collection" class="mt-7 border-b border-gold pb-1 text-[10px] uppercase tracking-[0.24em] text-gold transition hover:text-ivory">Explore the collection</a>' +
    '</div>';

  function renderCartUI() {
    var itemsEl = document.getElementById('cart-items');
    if (!itemsEl) return;

    var list = entries();
    var total = subtotal();
    var bagCount = count();

    var badge = document.getElementById('cart-badge');
    if (badge) {
      badge.textContent = bagCount;
      badge.classList.toggle('hidden', bagCount === 0);
    }

    var titleCount = document.getElementById('cart-title-count');
    if (titleCount) titleCount.textContent = bagCount ? '(' + bagCount + ')' : '';

    itemsEl.innerHTML = list.length ? list.map(rowHTML).join('') : EMPTY_HTML;

    var subtotalEl = document.getElementById('cart-subtotal');
    if (subtotalEl) subtotalEl.textContent = money(total);

    var shipMsg = document.getElementById('ship-msg');
    if (shipMsg) {
      shipMsg.innerHTML = 'Delivery ৳60 Dhaka / ৳120 outside · complimentary over ৳10,000';
    }

    var footer = document.getElementById('cart-footer');
    if (footer) footer.classList.toggle('hidden', list.length === 0);

    syncWish();
    if (window.lucide) lucide.createIcons();
  }

  document.addEventListener('click', function (e) {
    var addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      e.preventDefault();
      add(addBtn.getAttribute('data-add'), 1);
      if (addBtn.classList.contains('add-btn')) {
        if (!addBtn.dataset.label) addBtn.dataset.label = addBtn.innerHTML;
        addBtn.classList.add('is-added');
        addBtn.innerHTML = 'Added';
        clearTimeout(addBtn._addedTimer);
        addBtn._addedTimer = setTimeout(function () {
          addBtn.classList.remove('is-added');
          addBtn.innerHTML = addBtn.dataset.label;
        }, 1800);
      }
      return;
    }

    var wishBtn = e.target.closest('[data-wish]');
    if (wishBtn) {
      e.preventDefault();
      toggleWish(wishBtn.getAttribute('data-wish'));
      return;
    }

    var inc = e.target.closest('[data-inc]');
    if (inc) {
      var incId = inc.getAttribute('data-inc');
      setQty(incId, (cart.get(incId) || 0) + 1);
      return;
    }

    var dec = e.target.closest('[data-dec]');
    if (dec) {
      var decId = dec.getAttribute('data-dec');
      setQty(decId, (cart.get(decId) || 0) - 1);
      return;
    }

    var rem = e.target.closest('[data-remove]');
    if (rem) removeItem(rem.getAttribute('data-remove'));
  });

  window.Shopkhana = {
    money: money,
    add: add,
    setQty: setQty,
    remove: removeItem,
    clearCart: clearCart,
    toggleWish: toggleWish,
    isSaved: isSaved,
    syncWish: syncWish,
    count: count,
    subtotal: subtotal,
    entries: entries,
    toast: toast,
    renderCartUI: renderCartUI,
    onChange: function (fn) { listeners.push(fn); }
  };

  document.addEventListener('DOMContentLoaded', function () {
    renderCartUI();
    syncWish();
  });
})();
