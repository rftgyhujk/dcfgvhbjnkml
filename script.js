// Список доступных услуг, каждая услуга содержит метаданные для отображения и добавления в корзину
const services = [
  {
    id: "landing-dev",
    title: "Разработка лендинга",
    description: "Создание продающей страницы под ваш бизнес.",
    details:
      "Прорабатываем структуру блока, оффер, CTA-элементы и подключаем формы для заявок. Подходит для быстрого запуска продаж.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    sphere: "IT",
    price: "от 25 000 ₽",
    priceValue: 25000,
  },
  {
    id: "context-ads",
    title: "Настройка контекстной рекламы",
    description: "Запуск рекламных кампаний в поиске и на партнерских площадках.",
    details:
      "Собираем семантику, готовим объявления, настраиваем аналитику и оптимизируем стоимость заявки по итогам первых недель.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    sphere: "Маркетинг",
    price: "от 15 000 ₽",
    priceValue: 15000,
  },
  {
    id: "accounting",
    title: "Бухгалтерское сопровождение",
    description: "Ведение учета и сдача отчетности для ИП и ООО.",
    details:
      "Берем на себя ежедневные операции, контроль документов и подготовку отчетов с учетом актуальных требований законодательства.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    sphere: "Финансы",
    price: "от 12 000 ₽",
    priceValue: 12000,
  },
  {
    id: "legal-help",
    title: "Юридическая консультация",
    description: "Помощь по договорам, претензиям и правовым рискам.",
    details:
      "Проверяем договоры, подготавливаем правовые позиции и снижаем риски по спорным вопросам бизнеса.",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80",
    sphere: "Юриспруденция",
    price: "от 5 000 ₽",
    priceValue: 5000,
  },
  {
    id: "brand-design",
    title: "Дизайн фирменного стиля",
    description: "Логотип, палитра и визуальная система бренда.",
    details:
      "Создаем единый визуальный образ компании, который повышает узнаваемость и формирует доверие клиентов.",
    image:
      "https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?auto=format&fit=crop&w=1200&q=80",
    sphere: "Дизайн",
    price: "от 18 000 ₽",
    priceValue: 18000,
  },
  {
    id: "photo-video",
    title: "Фото и видеосъемка",
    description: "Контент для сайта, соцсетей и рекламных материалов.",
    details:
      "Планируем съемочный день, подбираем стиль и выдаем готовый медиаконтент под маркетинговые задачи.",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
    sphere: "Медиа",
    price: "от 20 000 ₽",
    priceValue: 20000,
  },
  {
    id: "hr-recruiting",
    title: "Подбор персонала",
    description: "Поиск и первичная оценка кандидатов под вашу вакансию.",
    details:
      "Составляем профиль вакансии, проводим скрининг и выводим релевантных кандидатов с проверкой компетенций.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
    sphere: "HR",
    price: "от 22 000 ₽",
    priceValue: 22000,
  },
  {
    id: "cleaning",
    title: "Клининговые услуги",
    description: "Комплексная уборка офисов, квартир и коммерческих помещений.",
    details:
      "Работаем по регулярному или разовому графику, используем профессиональные средства и контролируем качество уборки.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
    sphere: "Сервис",
    price: "от 3 000 ₽",
    priceValue: 3000,
  },
  {
    id: "repair",
    title: "Ремонт и отделка",
    description: "Косметический и капитальный ремонт под ключ.",
    details:
      "Выполняем работы по этапам: смета, закупка материалов, ремонт и финальная сдача объекта в согласованный срок.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    sphere: "Строительство",
    price: "от 30 000 ₽",
    priceValue: 30000,
  },
];

// Отмеченные пользователем категории услуг для фильтрации
// Множество выбранных сфер услуг для фильтрации результатов
const selectedSpheres = new Set();
// Уникальные категории услуг, используемые для создания кнопок фильтрации
const uniqueSpheres = [...new Set(services.map((item) => item.sphere))];

const filtersEl = document.querySelector("#filters");
const serviceGridEl = document.querySelector("#service-grid");
const noResultsEl = document.querySelector("#no-results");
const activeFilterLabelEl = document.querySelector("#active-filter-label");
const modalEl = document.querySelector("#service-modal");
const modalCloseEl = document.querySelector("#modal-close");
const modalImageEl = document.querySelector("#modal-image");
const modalTitleEl = document.querySelector("#modal-title");
const modalDescriptionEl = document.querySelector("#modal-description");
const modalSphereEl = document.querySelector("#modal-sphere");
const modalPriceEl = document.querySelector("#modal-price");
const modalAddCartEl = document.querySelector("#modal-add-cart");
const toastEl = document.querySelector("#toast");
const CART_STORAGE_KEY = "uslugi-plus-cart";
let toastTimerId = null;

function createFilterButtons() {
  // Создает динамические кнопки фильтрации по категориям сфер
  uniqueSpheres.forEach((sphere) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = sphere;
    btn.dataset.sphere = sphere;

    btn.addEventListener("click", () => {
      if (selectedSpheres.has(sphere)) {
        selectedSpheres.delete(sphere);
        btn.classList.remove("active");
      } else {
        selectedSpheres.add(sphere);
        btn.classList.add("active");
      }
      renderServices();
    });

    filtersEl.append(btn);
  });
}

function filterServices() {
  // Возвращает либо все услуги, либо только те, что соответствуют выбранным сферам
  if (selectedSpheres.size === 0) {
    return services;
  }
  return services.filter((item) => selectedSpheres.has(item.sphere));
}

function createCard(service) {
  // Строит HTML-карту услуги для отображения в сетке
  return `
    <article class="service-card">
      <h3>${service.title}</h3>
      <p>${service.description}</p>
      <div class="service-meta">
        <span class="service-sphere">${service.sphere}</span>
        <span class="service-price">${service.price}</span>
      </div>
      <div class="service-actions">
        <button class="outline-btn" type="button" data-open-id="${service.id}">
          Подробнее
        </button>
        <button class="secondary-btn" type="button" data-add-id="${service.id}">
          В корзину
        </button>
      </div>
    </article>
  `;
}

function renderActiveFilterLabel() {
  // Обновляет текст метки с текущими выбранными сферами
  if (selectedSpheres.size === 0) {
    activeFilterLabelEl.textContent = "Показаны все сферы.";
    return;
  }

  activeFilterLabelEl.textContent = `Выбрано сфер: ${selectedSpheres.size} (${[
    ...selectedSpheres,
  ].join(", ")}).`;
}

function renderServices() {
  // Рендерит список услуг и скрывает/показывает сообщение об отсутствии результатов
  const list = filterServices();
  serviceGridEl.innerHTML = list.map(createCard).join("");
  noResultsEl.classList.toggle("hidden", list.length > 0);
  renderActiveFilterLabel();
}

function openModal(service) {
  // Открывает модальное окно с подробным описанием услуги
  modalTitleEl.textContent = service.title;
  modalDescriptionEl.textContent = service.details;
  modalSphereEl.textContent = service.sphere;
  modalPriceEl.textContent = service.price;
  modalImageEl.src = service.image;
  modalImageEl.alt = service.title;
  modalAddCartEl.dataset.serviceId = service.id;
  modalEl.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  // Закрывает модальное окно и очищает его состояние
  modalEl.classList.add("hidden");
  modalImageEl.src = "";
  modalAddCartEl.dataset.serviceId = "";
  document.body.style.overflow = "";
}

function showToast(message) {
  // Показывает всплывающее уведомление с сообщением пользователю
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  toastEl.classList.add("show");
  if (toastTimerId) {
    clearTimeout(toastTimerId);
  }
  toastTimerId = setTimeout(() => {
    toastEl.classList.remove("show");
    toastEl.classList.add("hidden");
  }, 2000);
}

function addToCart(serviceId) {
  // Добавляет выбранную услугу в локальное хранилище корзины
  const service = services.find((item) => item.id === serviceId);
  if (!service) {
    return;
  }
  const cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "{}");
  cart[serviceId] = (cart[serviceId] || 0) + 1;
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  window.dispatchEvent(new Event("cart-updated"));
  showToast(`Услуга "${service.title}" добавлена в корзину`);
}

serviceGridEl.addEventListener("click", (event) => {
  // Обрабатывает клики по кнопкам "Подробнее" и "В корзину" внутри сетки услуг
  const openBtn = event.target.closest("[data-open-id]");
  if (openBtn) {
    const selectedService = services.find(
      (item) => item.id === openBtn.dataset.openId
    );
    if (selectedService) {
      openModal(selectedService);
    }
    return;
  }

  const addBtn = event.target.closest("[data-add-id]");
  if (addBtn) {
    addToCart(addBtn.dataset.addId);
  }
});

modalCloseEl.addEventListener("click", closeModal);
modalAddCartEl.addEventListener("click", () => {
  // Добавляет услугу в корзину из модального окна и затем закрывает модалку
  if (modalAddCartEl.dataset.serviceId) {
    addToCart(modalAddCartEl.dataset.serviceId);
    closeModal();
  }
});

modalEl.addEventListener("click", (event) => {
  if (event.target === modalEl) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  // Закрывает модалку по нажатию Escape
  if (event.key === "Escape" && !modalEl.classList.contains("hidden")) {
    closeModal();
  }
});

createFilterButtons();
renderServices();
