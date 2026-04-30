const CART_STORAGE_KEY = "uslugi-plus-cart";

// Справочник услуг для корзины, используемый при расчете суммы и отображении названий
const serviceCatalog = {
  "landing-dev": { title: "Разработка лендинга", priceValue: 25000 },
  "context-ads": { title: "Настройка контекстной рекламы", priceValue: 15000 },
  accounting: { title: "Бухгалтерское сопровождение", priceValue: 12000 },
  "legal-help": { title: "Юридическая консультация", priceValue: 5000 },
  "brand-design": { title: "Дизайн фирменного стиля", priceValue: 18000 },
  "photo-video": { title: "Фото и видеосъемка", priceValue: 20000 },
  "hr-recruiting": { title: "Подбор персонала", priceValue: 22000 },
  cleaning: { title: "Клининговые услуги", priceValue: 3000 },
  repair: { title: "Ремонт и отделка", priceValue: 30000 },
};

const cartItemsEl = document.querySelector("#cart-items");
const cartEmptyEl = document.querySelector("#cart-empty");
const cartTotalPriceEl = document.querySelector("#cart-total-price");
const checkoutFormEl = document.querySelector("#checkout-form");
const customerNameEl = document.querySelector("#customer-name");
const customerPhoneEl = document.querySelector("#customer-phone");
const contactMethodEl = document.querySelector("#contact-method");
const contactValueLabelEl = document.querySelector("#contact-value-label");
const contactValueEl = document.querySelector("#contact-value");
const checkoutMessageEl = document.querySelector("#checkout-message");

const methodPlaceholderMap = {
  Телефон: "+7 (___) ___-__-__",
  Email: "example@mail.com",
};

// Читает содержимое корзины из локального хранилища
function readCart() {
  return JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "{}");
}

// Записывает корзину в локальное хранилище и уведомляет другие части приложения
function writeCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  window.dispatchEvent(new Event("cart-updated"));
}

// Форматирует числовую цену в строку с разделителем тысяч и символом рубля
function formatPrice(value) {
  return `${value.toLocaleString("ru-RU")} ₽`;
}

// Переключает плейсхолдер и метку поля ввода контакта в зависимости от выбранного типа связи
function updateContactPlaceholder() {
  const selectedMethod = contactMethodEl.value;
  contactValueLabelEl.textContent = selectedMethod
    ? `Контакт для связи (${selectedMethod})`
    : "Контакт для связи";
  contactValueEl.placeholder =
    methodPlaceholderMap[selectedMethod] ?? "Введите контакт";
}

// Рендерит содержимое корзины, список услуг и общую сумму заказа
function renderCart() {
  const cart = readCart();
  const entries = Object.entries(cart).filter(([, qty]) => qty > 0);

  if (entries.length === 0) {
    cartItemsEl.innerHTML = "";
    cartEmptyEl.classList.remove("hidden");
    cartTotalPriceEl.textContent = "0 ₽";
    return;
  }

  cartEmptyEl.classList.add("hidden");
  cartItemsEl.innerHTML = entries
    .map(([id, qty]) => {
      const item = serviceCatalog[id];
      if (!item) {
        return "";
      }
      return `<li>${item.title} x${qty} - ${formatPrice(item.priceValue * qty)} <button class="outline-btn" type="button" data-remove-id="${id}">Убрать</button></li>`;
    })
    .join("");

  const total = entries.reduce((sum, [id, qty]) => {
    const item = serviceCatalog[id];
    return item ? sum + item.priceValue * qty : sum;
  }, 0);
  cartTotalPriceEl.textContent = formatPrice(total);
}

// Проверяет, корректно ли заполнена форма оформления заказа
function isCheckoutValid() {
  const hasItems = Object.values(readCart()).some((qty) => qty > 0);
  return (
    hasItems &&
    customerNameEl.value.trim().length > 1 &&
    customerPhoneEl.value.trim().length > 5 &&
    contactMethodEl.value.trim() !== "" &&
    contactValueEl.value.trim().length > 2
  );
}

cartItemsEl.addEventListener("click", (event) => {
  // Обрабатывает удаление одной позиции из корзины по клику на кнопку
  const removeBtn = event.target.closest("[data-remove-id]");
  if (!removeBtn) {
    return;
  }
  const cart = readCart();
  const currentQty = cart[removeBtn.dataset.removeId] || 0;
  if (currentQty <= 1) {
    delete cart[removeBtn.dataset.removeId];
  } else {
    cart[removeBtn.dataset.removeId] = currentQty - 1;
  }
  writeCart(cart);
  renderCart();
});

contactMethodEl.addEventListener("change", updateContactPlaceholder);

checkoutFormEl.addEventListener("submit", (event) => {
  // Обрабатывает отправку формы оформления, показывая сообщение о результате
  event.preventDefault();
  if (!isCheckoutValid()) {
    checkoutMessageEl.style.color = "#b91c1c";
    checkoutMessageEl.textContent =
      "Заполните данные клиента, способ связи и добавьте услуги в корзину.";
    return;
  }
  checkoutMessageEl.style.color = "#166534";
  checkoutMessageEl.textContent =
    "Данные приняты. Переходим к оплате, менеджер свяжется с вами.";
});

renderCart();
updateContactPlaceholder();
