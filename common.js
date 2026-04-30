(() => {
  const CART_STORAGE_KEY = "uslugi-plus-cart";

  // Приводит количество к безопасному числу: положительное целое или ноль
  function normalizeQty(value) {
    if (typeof value === "number") {
      return Number.isFinite(value) ? Math.max(0, value) : 0;
    }
    if (typeof value === "string") {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
    }
    if (value && typeof value === "object" && "qty" in value) {
      const parsed = Number(value.qty);
      return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
    }
    return 0;
  }

  // Считает общее количество позиций в корзине, игнорируя некорректные значения
  function getCartItemsCount() {
    let cart = {};
    try {
      cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "{}");
    } catch {
      cart = {};
    }

    if (!cart || typeof cart !== "object") {
      return 0;
    }

    return Object.values(cart).reduce((sum, qty) => sum + normalizeQty(qty), 0);
  }

  // Обновляет метки корзины на всех ссылках с учетом текущего количества товаров
  function updateCartLinks() {
    const count = getCartItemsCount();
    const label = `Корзина (${count})`;

    document.querySelectorAll("[data-cart-link]").forEach((link) => {
      link.setAttribute("aria-label", label);

      let badge = link.querySelector("[data-cart-count]");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "cart-badge";
        badge.setAttribute("data-cart-count", "");
        link.append(" ", badge);
      }
      badge.textContent = String(count);
    });
  }

  // Слушает изменения локального хранилища, чтобы синхронизировать счётчик корзины
  window.addEventListener("storage", (event) => {
    if (event.key === CART_STORAGE_KEY) {
      updateCartLinks();
    }
  });

  // Обновляет счётчик корзины при собственном событии внутри приложений
  window.addEventListener("cart-updated", updateCartLinks);

  updateCartLinks();
})();
