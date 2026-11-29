/* Sweet by Vale — menú, pedido en 3 pasos, mensaje de WhatsApp y tarjeta de resumen. */

const WHATSAPP_NUMBER = "18623798696";
const MIN_LEAD_DAYS = 2; // días mínimos de anticipación
// Fase 2: URL del registro de pedidos (Google Sheets). Vacío = no se registra.
const SHEETS_ENDPOINT = "";

const SIZES = [
  { id: "5", oz: 5, price: 4 },
  { id: "9", oz: 9, price: 6 },
];

const PRODUCTS = [
  {
    id: "parfait", img: "parfait-mora-studio.jpg",
    name: { es: "Parfait de mora", en: "Blackberry parfait" },
    desc: { es: "Fruta, granola y arequipe, con la base que prefieras.", en: "Fruit, granola and dulce de leche over the base you prefer." },
    option: {
      type: "radio",
      label: { es: "Base", en: "Base" },
      choices: [{ es: "Cottage cheese", en: "Cottage cheese" }, { es: "Yogur griego", en: "Greek yogurt" }],
      initial: [0],
    },
  },
  {
    id: "rice", img: "arroz-con-leche-studio.jpg",
    name: { es: "Arroz con leche", en: "Rice pudding" },
    desc: { es: "Receta casera, con los toppings que elijas.", en: "A homemade recipe finished with the toppings you choose." },
    option: {
      type: "checkbox",
      label: { es: "Toppings", en: "Toppings" },
      choices: [{ es: "Canela", en: "Cinnamon" }, { es: "Leche condensada", en: "Condensed milk" }, { es: "Uvas pasas", en: "Raisins" }],
      initial: [0],
    },
  },
  {
    id: "gelatin", img: "gelatina-mosaico-studio.jpg",
    name: { es: "Gelatina mosaico", en: "Mosaic gelatin" },
    desc: { es: "Cubos de gelatina de varios sabores en crema suave.", en: "Cubes of assorted gelatin flavors set in soft cream." },
  },
  {
    id: "mango", img: "cheesecake-mango-studio.jpg",
    name: { es: "Cheesecake de mango", en: "Mango cheesecake" },
    desc: { es: "Base de galleta, mezcla cremosa y mango fresco.", en: "Cookie base, creamy filling and fresh mango." },
  },
  {
    id: "carlota", img: "carlota-limon-studio.jpg",
    name: { es: "Carlota de limón", en: "Lime carlota" },
    desc: { es: "Crema suave de limón sobre una base delicada de galleta.", en: "Smooth lime cream over a delicate cookie base." },
  },
  {
    id: "passion", img: "mousse-maracuya-studio.jpg",
    name: { es: "Mousse de maracuyá", en: "Passion fruit mousse" },
    desc: { es: "Base de galleta, mousse sedosa y cobertura de maracuyá.", en: "Cookie base, silky mousse and passion fruit topping." },
  },
];

const T = {
  es: {
    skip: "Saltar al contenido", navMenu: "Menú", navHow: "Cómo pedir", navStory: "Valeria", myOrder: "Mi pedido",
    heroKicker: "Por encargo en Wayne, New Jersey",
    heroTitle: "Postres en vaso <em>hechos a mano</em> por Valeria.",
    galleryTitle: "Así llegan <em>a tu mesa</em>", galleryIntro: "Fotos reales de pedidos preparados por Valeria.", from: "desde",
    heroLede: "Elige tus favoritos, dinos la fecha y recíbelos en Wayne, New Jersey. Cada pedido ayuda a Valeria a crecer como joven emprendedora.",
    heroCta: "Elegir mis postres", heroSecondary: "Conoce a Valeria",
    factPriceLabel: "Dos tamaños", factPrice: "5 oz $4 y 9 oz $6",
    factLeadLabel: "Por encargo", factLead: "Pide con 2 días de anticipación",
    factPayLabel: "Pago", factPay: "Zelle o efectivo",
    menuTitle: "Arma tu <em>pedido</em>",
    menuIntro: "Elige el tamaño de cada postre y agrégalo. Puedes cambiar cantidades antes de enviar.",
    allergens: "Nuestros postres pueden contener lácteos, gluten, frutos secos y huevo. Si tienes una alergia, escríbela en tu pedido y la confirmamos por WhatsApp.",
    howTitle: "Pedir toma <em>un minuto</em>",
    how1Title: "Elige tus postres", how1Text: "Tamaño, cantidad y toppings. El total se actualiza al instante.",
    how2Title: "Dinos cuándo y dónde", how2Text: "Recoge en Wayne o pide entrega a domicilio. El cargo de entrega se confirma antes de preparar.",
    how3Title: "Envía por WhatsApp", how3Text: "Tu pedido llega listo y con número. Valeria confirma disponibilidad y coordina el pago.",
    storyTitle: "Más que un postre, <em>una oportunidad para crecer</em>",
    storyP1: "Sweet by Vale nació de la ilusión de Valeria por crear postres bonitos y deliciosos. Con el apoyo de su familia, prepara cada pedido a mano en Wayne.",
    storyP2: "Cada compra le permite practicar la organización, cuidar la presentación, atender a sus clientes y entender el valor de trabajar por sus metas.",
    storyQuote: "Cada pedido es un paso más en el sueño de Valeria.", storyCta: "Hacer un pedido",
    closingTitle: "¿Un evento o un <em>pedido grande</em>?",
    closingText: "Para cumpleaños, reuniones y celebraciones preparamos cantidades especiales. Escríbenos y armamos tu pedido juntos.",
    closingCta: "Escribir por WhatsApp",
    barCta: "Ver mi pedido", close: "Cerrar", back: "Atrás", next: "Continuar", toReview: "Revisar pedido",
    send: "Enviar pedido por WhatsApp", sendAgain: "Abrir WhatsApp de nuevo", newOrder: "Hacer otro pedido",
    add: "Agregar", added: "Agregado", inCart: (n) => `${n} en tu pedido`,
    unit: (n) => (n === 1 ? "1 postre" : `${n} postres`),
    step: (n) => `Paso ${n} de 3`,
    titles: ["Tu pedido", "Entrega y pago", "Revisa y envía", "Pedido listo"],
    empty: "Todavía no has agregado postres.", seeMenu: "Ver el menú",
    remove: "Quitar", less: "Quitar uno", more: "Agregar uno", total: "Total",
    nameLabel: "Tu nombre", dateLabel: "Fecha de entrega", dateHint: "Necesitamos mínimo 2 días para preparar tu pedido.",
    methodLabel: "¿Cómo lo recibes?", pickup: "Recojo en Wayne", delivery: "Entrega a domicilio",
    addressLabel: "Zona o dirección", addressHint: "El cargo de entrega depende de la ubicación y se confirma por WhatsApp.",
    payLabel: "Forma de pago", cash: "Efectivo", notesLabel: "Alergias o indicaciones (opcional)",
    errName: "Escribe tu nombre.", errDate: "Elige una fecha con mínimo 2 días de anticipación.",
    errMethod: "Elige cómo recibes tu pedido.", errAddress: "Escribe la zona o dirección de entrega.", errPay: "Elige la forma de pago.",
    order: "Pedido", rName: "Nombre", rDate: "Fecha", rMethod: "Entrega", rPay: "Pago", rNotes: "Notas",
    pickupValue: "Recogida en Wayne", deliveryValue: "Entrega a domicilio", deliveryFee: "cargo por confirmar",
    reviewNote: "Al enviar se abre WhatsApp con tu pedido escrito. Valeria confirma disponibilidad antes de prepararlo.",
    doneText: "Envía el mensaje en WhatsApp para que Valeria reciba tu pedido. Esta es tu tarjeta de resumen: guárdala o compártela.",
    downloadCard: "Guardar tarjeta", shareCard: "Compartir tarjeta",
    msgHello: "Hola, quiero hacer este pedido:", msgAsk: "¿Me confirman disponibilidad? Gracias.",
    cardTitle: "Resumen de pedido", cardDate: "FECHA DE ENTREGA", cardId: "N.º DE PEDIDO",
    cardDesc: "DESCRIPCIÓN", cardQty: "CANT.", cardPrice: "PRECIO", cardSub: "SUBTOTAL",
    cardSize: (oz) => `Presentación de ${oz} oz`, cardUnits: "TOTAL DE UNIDADES", cardTotal: "VALOR TOTAL",
    cardDetails: "DATOS DEL PEDIDO", cardPay: "Forma de pago",
    cardNote: "Sweet by Vale confirma disponibilidad por WhatsApp.", cardThanks: "Gracias por elegir Sweet by Vale",
    langLabel: "Change language to English",
  },
  en: {
    skip: "Skip to content", navMenu: "Menu", navHow: "How to order", navStory: "Valeria", myOrder: "My order",
    heroKicker: "Made to order in Wayne, New Jersey",
    heroTitle: "Dessert cups <em>handmade</em> by Valeria.",
    galleryTitle: "How they reach <em>your table</em>", galleryIntro: "Real photos of orders prepared by Valeria.", from: "from",
    heroLede: "Pick your favorites, tell us the date and get them in Wayne, New Jersey. Every order helps Valeria grow as a young entrepreneur.",
    heroCta: "Choose my desserts", heroSecondary: "Meet Valeria",
    factPriceLabel: "Two sizes", factPrice: "5 oz $4 and 9 oz $6",
    factLeadLabel: "Made to order", factLead: "Order 2 days ahead",
    factPayLabel: "Payment", factPay: "Zelle or cash",
    menuTitle: "Build your <em>order</em>",
    menuIntro: "Choose a size for each dessert and add it. You can change quantities before sending.",
    allergens: "Our desserts may contain dairy, gluten, tree nuts and egg. If you have an allergy, write it in your order and we will confirm on WhatsApp.",
    howTitle: "Ordering takes <em>a minute</em>",
    how1Title: "Choose your desserts", how1Text: "Size, quantity and toppings. The total updates right away.",
    how2Title: "Tell us when and where", how2Text: "Pick up in Wayne or ask for home delivery. The delivery fee is confirmed before we prepare.",
    how3Title: "Send on WhatsApp", how3Text: "Your order arrives complete and numbered. Valeria confirms availability and arranges payment.",
    storyTitle: "More than dessert, <em>a chance to grow</em>",
    storyP1: "Sweet by Vale began with Valeria's excitement for making beautiful, delicious desserts. With her family's support, she prepares every order by hand in Wayne.",
    storyP2: "Every purchase lets her practice organization, care for presentation, serve her customers and learn the value of working toward her goals.",
    storyQuote: "Every order is one more step in Valeria's dream.", storyCta: "Place an order",
    closingTitle: "An event or a <em>large order</em>?",
    closingText: "For birthdays, gatherings and celebrations we prepare special quantities. Message us and we will plan your order together.",
    closingCta: "Message on WhatsApp",
    barCta: "View my order", close: "Close", back: "Back", next: "Continue", toReview: "Review order",
    send: "Send order on WhatsApp", sendAgain: "Open WhatsApp again", newOrder: "Start another order",
    add: "Add", added: "Added", inCart: (n) => `${n} in your order`,
    unit: (n) => (n === 1 ? "1 dessert" : `${n} desserts`),
    step: (n) => `Step ${n} of 3`,
    titles: ["Your order", "Delivery and payment", "Review and send", "Order ready"],
    empty: "You have not added any desserts yet.", seeMenu: "See the menu",
    remove: "Remove", less: "Remove one", more: "Add one", total: "Total",
    nameLabel: "Your name", dateLabel: "Delivery date", dateHint: "We need at least 2 days to prepare your order.",
    methodLabel: "How do you get it?", pickup: "Pickup in Wayne", delivery: "Home delivery",
    addressLabel: "Area or address", addressHint: "The delivery fee depends on location and is confirmed on WhatsApp.",
    payLabel: "Payment method", cash: "Cash", notesLabel: "Allergies or instructions (optional)",
    errName: "Enter your name.", errDate: "Choose a date at least 2 days from today.",
    errMethod: "Choose how you get your order.", errAddress: "Enter the delivery area or address.", errPay: "Choose a payment method.",
    order: "Order", rName: "Name", rDate: "Date", rMethod: "Delivery", rPay: "Payment", rNotes: "Notes",
    pickupValue: "Pickup in Wayne", deliveryValue: "Home delivery", deliveryFee: "fee to be confirmed",
    reviewNote: "Sending opens WhatsApp with your order written out. Valeria confirms availability before preparing it.",
    doneText: "Send the message in WhatsApp so Valeria receives your order. This is your summary card: save it or share it.",
    downloadCard: "Save card", shareCard: "Share card",
    msgHello: "Hello, I would like to place this order:", msgAsk: "Could you confirm availability? Thank you.",
    cardTitle: "Order summary", cardDate: "DELIVERY DATE", cardId: "ORDER NO.",
    cardDesc: "DESCRIPTION", cardQty: "QTY", cardPrice: "PRICE", cardSub: "SUBTOTAL",
    cardSize: (oz) => `${oz} oz size`, cardUnits: "TOTAL UNITS", cardTotal: "ORDER TOTAL",
    cardDetails: "ORDER DETAILS", cardPay: "Payment",
    cardNote: "Sweet by Vale confirms availability on WhatsApp.", cardThanks: "Thank you for choosing Sweet by Vale",
    langLabel: "Cambiar idioma a español",
  },
};

/* ---------- Estado ---------- */
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* sin almacenamiento */ } },
};

let lang = store.get("sbv-lang", "es") === "en" ? "en" : "es";
let cart = store.get("sbv-cart", []).filter((l) => PRODUCTS.some((p) => p.id === l.pid) && SIZES.some((s) => s.id === l.size) && Array.isArray(l.opts) && l.qty > 0);
let step = 1;
let orderId = "";
let cardUrl = "";
let cardBlob = null;
const picks = Object.fromEntries(PRODUCTS.map((p) => [p.id, { size: "5", opts: p.option ? [...p.option.initial] : [] }]));

const $ = (id) => document.getElementById(id);
const t = (key) => T[lang][key];
const money = (n) => `$${n}`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const product = (id) => PRODUCTS.find((p) => p.id === id);
const size = (id) => SIZES.find((s) => s.id === id);
const lineKey = (l) => `${l.pid}|${l.size}|${l.opts.join(",")}`;
const lineOpts = (l) => l.opts.map((i) => product(l.pid).option.choices[i][lang]).join(", ");
const count = () => cart.reduce((n, l) => n + l.qty, 0);
const total = () => cart.reduce((n, l) => n + l.qty * size(l.size).price, 0);

function formatDate(value) {
  const [y, m, d] = value.split("-").map(Number);
  const text = new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date(y, m - 1, d));
  return text.charAt(0).toUpperCase() + text.slice(1);
}
function isoDate(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}
function minDate() {
  const d = new Date();
  d.setDate(d.getDate() + MIN_LEAD_DAYS);
  return isoDate(d);
}
function newOrderId() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `SBV-${p(d.getMonth() + 1)}${p(d.getDate())}${String(d.getFullYear()).slice(2)}-${p(d.getHours())}${p(d.getMinutes())}`;
}

/* ---------- Menú ---------- */
function renderMenu() {
  $("productGrid").innerHTML = PRODUCTS.map((p, index) => {
    const pick = picks[p.id];
    const options = p.option
      ? `<fieldset class="options"><legend>${p.option.label[lang]}</legend>${p.option.choices
          .map((c, i) => `<label class="chip"><input type="${p.option.type}" name="opt-${p.id}" value="${i}" ${pick.opts.includes(i) ? "checked" : ""} /><span>${c[lang]}</span></label>`)
          .join("")}</fieldset>`
      : "";
    const sizes = SIZES.map((s) => `<label class="size"><input type="radio" name="size-${p.id}" value="${s.id}" ${pick.size === s.id ? "checked" : ""} /><span>${s.oz} oz <b>${money(s.price)}</b></span></label>`).join("");
    return `<article class="product rv" style="--i: ${index % 3}" data-pid="${p.id}">
      <div class="product-photo"><img src="assets/${p.img}" alt="${p.name[lang]}" loading="lazy" /><span class="price-tag">${t("from")} <b>${money(SIZES[0].price)}</b></span></div>
      <div class="product-body">
        <h3>${p.name[lang]}</h3>
        <p>${p.desc[lang]}</p>
        ${options}
        <fieldset class="sizes" aria-label="${p.name[lang]}">${sizes}</fieldset>
        <div class="add-row">
          <button class="btn btn-plum" type="button" data-add>${t("add")} · ${money(size(pick.size).price)}</button>
          <p class="in-cart" aria-live="polite"></p>
        </div>
      </div>
    </article>`;
  }).join("");
  renderInCart();
  observeReveals();
}

function renderInCart() {
  document.querySelectorAll(".product").forEach((card) => {
    const n = cart.filter((l) => l.pid === card.dataset.pid).reduce((sum, l) => sum + l.qty, 0);
    card.querySelector(".in-cart").textContent = n ? t("inCart")(n) : "";
  });
}

$("productGrid").addEventListener("change", (event) => {
  const card = event.target.closest(".product");
  if (!card) return;
  const pick = picks[card.dataset.pid];
  if (event.target.name.startsWith("size-")) {
    pick.size = event.target.value;
    card.querySelector("[data-add]").textContent = `${t("add")} · ${money(size(pick.size).price)}`;
  } else {
    pick.opts = [...card.querySelectorAll(".options input:checked")].map((input) => Number(input.value));
  }
});

$("productGrid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const pid = button.closest(".product").dataset.pid;
  const pick = picks[pid];
  const line = { pid, size: pick.size, opts: [...pick.opts].sort(), qty: 1 };
  const existing = cart.find((l) => lineKey(l) === lineKey(line));
  if (existing) existing.qty += 1;
  else cart.push(line);
  cartChanged();
  flyToCart(button.closest(".product").querySelector(".product-photo img"));
  button.textContent = t("added");
  button.classList.add("done");
  window.setTimeout(() => { button.classList.remove("done"); button.textContent = `${t("add")} · ${money(size(picks[pid].size).price)}`; }, 1000);
});

/* ---------- Pedido ---------- */
function cartChanged() {
  store.set("sbv-cart", cart);
  const n = count();
  const badge = $("headerCount");
  badge.textContent = String(n);
  badge.classList.remove("bump");
  void badge.offsetWidth;
  badge.classList.add("bump");
  $("barCount").textContent = t("unit")(n);
  $("barTotal").textContent = money(total());
  const bar = $("cartBar");
  bar.hidden = n === 0 || $("orderDialog").open;
  bar.classList.remove("bump");
  void bar.offsetWidth;
  bar.classList.add("bump");
  renderInCart();
  renderLines();
  renderFoot();
}

function renderLines() {
  const box = $("cartLines");
  if (!cart.length) {
    box.innerHTML = `<div class="empty"><p>${t("empty")}</p><button class="btn btn-plum" type="button" data-see-menu>${t("seeMenu")}</button></div>`;
    return;
  }
  box.innerHTML = cart.map((l, i) => {
    const p = product(l.pid);
    const s = size(l.size);
    const opts = lineOpts(l);
    return `<div class="line">
      <div><div class="line-name">${p.name[lang]}</div><div class="line-detail">${s.oz} oz · ${money(s.price)}${opts ? ` · ${opts}` : ""}</div></div>
      <div class="line-price">${money(s.price * l.qty)}</div>
      <div class="line-foot">
        <div class="stepper">
          <button type="button" data-step="-1" data-i="${i}" aria-label="${t("less")}">−</button>
          <output>${l.qty}</output>
          <button type="button" data-step="1" data-i="${i}" aria-label="${t("more")}">+</button>
        </div>
        <button class="remove" type="button" data-remove="${i}">${t("remove")}</button>
      </div>
    </div>`;
  }).join("");
}

$("cartLines").addEventListener("click", (event) => {
  if (event.target.closest("[data-see-menu]")) {
    closeDialog();
    $("menu").scrollIntoView();
    return;
  }
  const stepBtn = event.target.closest("[data-step]");
  const removeBtn = event.target.closest("[data-remove]");
  if (stepBtn) {
    const line = cart[Number(stepBtn.dataset.i)];
    line.qty += Number(stepBtn.dataset.step);
    if (line.qty <= 0) cart.splice(Number(stepBtn.dataset.i), 1);
  } else if (removeBtn) {
    cart.splice(Number(removeBtn.dataset.remove), 1);
  } else return;
  cartChanged();
});

function renderFoot() {
  const showTotal = step <= 2 && cart.length > 0;
  $("footTotal").hidden = !showTotal;
  $("footTotal").innerHTML = `<span>${t("unit")(count())}</span><strong>${money(total())}</strong>`;
  $("backBtn").hidden = step === 1 || step === 4;
  $("nextBtn").hidden = step >= 3 || !cart.length;
  $("nextBtn").textContent = step === 2 ? t("toReview") : t("next");
  $("sendBtn").hidden = step < 3;
  $("sendBtn").textContent = step === 4 ? t("sendAgain") : t("send");
  $("newOrderBtn").hidden = step !== 4;
}

function goStep(next) {
  step = next;
  $("formError").hidden = true;
  document.querySelectorAll(".pane").forEach((pane) => { pane.hidden = Number(pane.dataset.pane) !== step; });
  $("dialogTitle").textContent = t("titles")[step - 1];
  $("stepLabel").textContent = step === 4 ? `${t("order")} ${orderId}` : t("step")(step);
  $("progressFill").style.width = `${Math.min(step, 3) / 3 * 100}%`;
  if (step === 3) renderReview();
  if (step === 4) buildCard();
  renderFoot();
  document.querySelector(".dialog-body").scrollTop = 0;
}

function details() {
  const form = $("orderForm");
  return {
    name: $("customerName").value.trim(),
    date: $("requestedDate").value,
    method: form.elements.fulfillment.value,
    address: $("deliveryAddress").value.trim(),
    payment: form.elements.payment.value,
    notes: $("notes").value.trim(),
  };
}

function validateDetails() {
  const d = details();
  let error = "";
  let focus = null;
  if (!d.name) { error = t("errName"); focus = $("customerName"); }
  else if (!d.date || d.date < minDate()) { error = t("errDate"); focus = $("requestedDate"); }
  else if (!d.method) { error = t("errMethod"); focus = $("fulfillPickup"); }
  else if (d.method === "delivery" && !d.address) { error = t("errAddress"); focus = $("deliveryAddress"); }
  else if (!d.payment) { error = t("errPay"); focus = $("payZelle"); }
  $("formError").textContent = error;
  $("formError").hidden = !error;
  if (focus) focus.focus();
  return !error;
}

function methodText(d) {
  return d.method === "pickup" ? t("pickupValue") : `${t("deliveryValue")} (${t("deliveryFee")})`;
}
function payText(d) {
  return d.payment === "zelle" ? "Zelle" : t("cash");
}

function buildMessage(d) {
  const lines = cart.map((l) => {
    const s = size(l.size);
    const opts = lineOpts(l);
    return `• *${l.qty} ×* ${product(l.pid).name[lang]} (${s.oz} oz) — ${money(s.price * l.qty)}${opts ? `\n   _${opts}_` : ""}`;
  });
  return [
    "*SWEET BY VALE* 🤍",
    `*${t("order")} ${orderId}*`,
    "",
    t("msgHello"),
    "",
    ...lines,
    "",
    `*TOTAL: ${t("unit")(count())} · ${money(total())}*`,
    "",
    `👤 *${t("rName")}:* ${d.name}`,
    `📅 *${t("rDate")}:* ${formatDate(d.date)}`,
    `📍 *${t("rMethod")}:* ${methodText(d)}`,
    d.method === "delivery" ? `🏠 *${t("addressLabel")}:* ${d.address}` : null,
    `💳 *${t("rPay")}:* ${payText(d)}`,
    d.notes ? `📝 *${t("rNotes")}:* ${d.notes}` : null,
    "",
    t("msgAsk"),
  ].filter((line) => line !== null).join("\n");
}

function renderReview() {
  const d = details();
  orderId = newOrderId();
  const items = cart.map((l) => {
    const s = size(l.size);
    const opts = lineOpts(l);
    return `<li><b>${l.qty} ×</b><span>${product(l.pid).name[lang]} · ${s.oz} oz${opts ? `<small>${opts}</small>` : ""}</span><b>${money(s.price * l.qty)}</b></li>`;
  }).join("");
  $("review").innerHTML = `
    <div class="review-card">
      <p class="review-id">${t("order")} ${orderId}</p>
      <ul class="review-items">${items}</ul>
      <div class="review-total"><span>${t("unit")(count())}</span><strong>${money(total())}</strong></div>
    </div>
    <dl class="review-meta">
      <dt>${t("rName")}</dt><dd>${esc(d.name)}</dd>
      <dt>${t("rDate")}</dt><dd>${formatDate(d.date)}</dd>
      <dt>${t("rMethod")}</dt><dd>${methodText(d)}${d.method === "delivery" ? `<br />${esc(d.address)}` : ""}</dd>
      <dt>${t("rPay")}</dt><dd>${payText(d)}</dd>
      ${d.notes ? `<dt>${t("rNotes")}</dt><dd>${esc(d.notes)}</dd>` : ""}
    </dl>
    <p class="review-note">${t("reviewNote")}</p>`;
  $("sendBtn").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage(d))}`;
}

function recordOrder(d) {
  if (!SHEETS_ENDPOINT) return;
  const payload = {
    id: orderId, createdAt: new Date().toISOString(), lang,
    name: d.name, date: d.date, method: d.method, address: d.address, payment: d.payment, notes: d.notes,
    units: count(), total: total(),
    items: cart.map((l) => ({ product: product(l.pid).name.es, oz: size(l.size).oz, price: size(l.size).price, qty: l.qty, options: l.opts.map((i) => product(l.pid).option.choices[i].es).join(", ") })),
  };
  try {
    fetch(SHEETS_ENDPOINT, { method: "POST", mode: "no-cors", keepalive: true, body: JSON.stringify(payload) }).catch(() => {});
  } catch { /* el pedido sigue por WhatsApp */ }
}

/* ---------- Tarjeta de resumen (imagen) ---------- */
async function buildCard() {
  const d = details();
  const preview = $("cardPreview");
  try {
    if (document.fonts && document.fonts.load) {
      await Promise.all([document.fonts.load('600 60px "Fraunces"'), document.fonts.load('italic 500 30px "Fraunces"'), document.fonts.load('700 30px "Figtree"'), document.fonts.load('400 30px "Figtree"')]);
    }
    let logo = null;
    try {
      logo = new Image();
      logo.src = "assets/logo-round.png";
      await logo.decode();
    } catch { logo = null; }

    const W = 1080;
    const ROW = 132;
    const rowsTop = 620;
    const boxTop = rowsTop + cart.length * ROW + 36;
    const detailLines = [d.name, d.method === "pickup" ? t("pickupValue") : `${t("deliveryValue")}: ${d.address}`, `${t("cardPay")}: ${payText(d)}`];
    const detailsTop = boxTop + 140 + 84;
    const H = detailsTop + detailLines.length * 48 + 210;

    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const c = canvas.getContext("2d");
    const PLUM = "#45224c", GOLD = "#a97b24", MUTED = "#7a6a7e", SOFT = "#e7c987";
    const DISPLAY = '"Fraunces", Georgia, serif', BODY = '"Figtree", Arial, sans-serif';
    const text = (str, x, y, font, color, align = "left", spacing = "0px") => {
      c.font = font; c.fillStyle = color; c.textAlign = align;
      if ("letterSpacing" in c) c.letterSpacing = spacing;
      c.fillText(str, x, y);
    };
    const fit = (str, x, y, weight, px, color, maxWidth) => {
      let s = px;
      c.font = `${weight} ${s}px ${BODY}`;
      while (c.measureText(str).width > maxWidth && s > 18) { s -= 1; c.font = `${weight} ${s}px ${BODY}`; }
      text(str, x, y, `${weight} ${s}px ${BODY}`, color);
    };

    const bg = c.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#fffcfa");
    bg.addColorStop(1, "#f8ecf2");
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(240, 215, 190, 0.5)";
    c.beginPath(); c.arc(W + 20, H - 40, 300, 0, Math.PI * 2); c.fill();
    c.fillStyle = "rgba(255, 255, 255, 0.7)";
    c.beginPath(); c.arc(40, 60, 190, 0, Math.PI * 2); c.fill();

    if (logo) c.drawImage(logo, W / 2 - 85, 50, 170, 170);
    else text("Sweet by Vale", W / 2, 150, `600 58px ${DISPLAY}`, PLUM, "center");
    text(t("cardTitle"), W / 2, 318, `600 76px ${DISPLAY}`, PLUM, "center");
    const rule = c.createLinearGradient(W / 2 - 120, 0, W / 2 + 120, 0);
    rule.addColorStop(0, GOLD); rule.addColorStop(0.5, SOFT); rule.addColorStop(1, GOLD);
    c.fillStyle = rule;
    c.fillRect(W / 2 - 120, 348, 240, 4);

    text(t("cardDate"), 110, 440, `700 22px ${BODY}`, GOLD, "left", "3px");
    fit(formatDate(d.date), 110, 484, 700, 32, PLUM, 560);
    text(t("cardId"), 970, 440, `700 22px ${BODY}`, GOLD, "right", "3px");
    text(orderId, 970, 484, `700 32px ${BODY}`, PLUM, "right");

    text(t("cardDesc"), 120, 584, `700 21px ${BODY}`, "#9a7a9e", "left", "3px");
    text(t("cardQty"), 615, 584, `700 21px ${BODY}`, "#9a7a9e", "center", "3px");
    text(t("cardPrice"), 745, 584, `700 21px ${BODY}`, "#9a7a9e", "center", "3px");
    text(t("cardSub"), 960, 584, `700 21px ${BODY}`, "#9a7a9e", "right", "3px");
    c.fillStyle = "rgba(69, 34, 76, 0.16)";
    c.fillRect(120, 606, 840, 2);

    cart.forEach((l, i) => {
      const y = rowsTop + i * ROW;
      const s = size(l.size);
      const opts = lineOpts(l);
      fit(product(l.pid).name[lang], 120, y + 56, 700, 33, PLUM, 440);
      fit(`${t("cardSize")(s.oz)}${opts ? ` · ${opts}` : ""}`, 120, y + 94, 400, 24, MUTED, 440);
      text(String(l.qty), 615, y + 78, `700 34px ${BODY}`, PLUM, "center");
      text(money(s.price), 745, y + 78, `400 32px ${BODY}`, PLUM, "center");
      text(money(s.price * l.qty), 960, y + 78, `700 38px ${BODY}`, PLUM, "right");
      if (i < cart.length - 1) { c.fillStyle = "rgba(69, 34, 76, 0.1)"; c.fillRect(120, y + ROW - 2, 840, 2); }
    });

    c.beginPath();
    if (c.roundRect) c.roundRect(104, boxTop, 872, 140, 30); else c.rect(104, boxTop, 872, 140);
    c.fillStyle = "#fbf1f6"; c.fill();
    c.lineWidth = 2.5; c.strokeStyle = SOFT; c.stroke();
    text(t("cardUnits"), 142, boxTop + 54, `700 22px ${BODY}`, "#7d5d82", "left", "3px");
    text(t("unit")(count()), 142, boxTop + 100, `700 36px ${BODY}`, PLUM);
    text(t("cardTotal"), 938, boxTop + 48, `700 22px ${BODY}`, "#7d5d82", "right", "3px");
    text(money(total()), 938, boxTop + 112, `600 64px ${DISPLAY}`, PLUM, "right");

    text(t("cardDetails"), W / 2, detailsTop - 12, `700 22px ${BODY}`, GOLD, "center", "3px");
    detailLines.forEach((line, i) => {
      c.font = `${i === 0 ? 700 : 400} 30px ${BODY}`;
      let str = line;
      while (c.measureText(str).width > 860 && str.length > 10) str = `${str.slice(0, -2).trimEnd()}…`;
      text(str, W / 2, detailsTop + 40 + i * 48, `${i === 0 ? 700 : 400} 30px ${BODY}`, i === 0 ? PLUM : MUTED, "center");
    });
    const noteY = detailsTop + detailLines.length * 48 + 60;
    text(t("cardNote"), W / 2, noteY, `400 25px ${BODY}`, MUTED, "center");
    c.fillStyle = GOLD;
    c.fillRect(W / 2 - 45, noteY + 44, 90, 2);
    text(t("cardThanks"), W / 2, noteY + 96, `italic 500 28px ${DISPLAY}`, PLUM, "center");

    cardBlob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (cardUrl) URL.revokeObjectURL(cardUrl);
    cardUrl = URL.createObjectURL(cardBlob);
    preview.src = cardUrl;
    $("downloadCard").href = cardUrl;
    $("downloadCard").download = `pedido-sweet-by-vale-${orderId}.png`;
    const file = new File([cardBlob], `pedido-${orderId}.png`, { type: "image/png" });
    $("shareCard").hidden = !(navigator.canShare && navigator.canShare({ files: [file] }));
  } catch {
    preview.hidden = true;
    $("downloadCard").hidden = true;
  }
}

$("shareCard").addEventListener("click", async () => {
  if (!cardBlob) return;
  try {
    await navigator.share({ files: [new File([cardBlob], `pedido-${orderId}.png`, { type: "image/png" })], title: `Sweet by Vale ${orderId}` });
  } catch { /* cancelado */ }
});

/* ---------- Panel ---------- */
function openDialog() {
  const dialog = $("orderDialog");
  if (dialog.open) return;
  goStep(!cart.length || step >= 3 ? 1 : step);
  dialog.showModal();
  $("cartBar").hidden = true;
}
function closeDialog() {
  $("orderDialog").close();
}
$("orderDialog").addEventListener("close", () => {
  if (step === 4) resetOrder();
  $("cartBar").hidden = count() === 0;
});
$("orderDialog").addEventListener("click", (event) => {
  if (event.target === $("orderDialog")) closeDialog();
});
document.querySelectorAll("[data-open-order]").forEach((button) => button.addEventListener("click", openDialog));
$("closeDialog").addEventListener("click", closeDialog);
$("orderForm").addEventListener("submit", (event) => event.preventDefault());

$("nextBtn").addEventListener("click", () => {
  if (step === 1 && cart.length) goStep(2);
  else if (step === 2 && validateDetails()) goStep(3);
});
$("backBtn").addEventListener("click", () => goStep(step - 1));

$("sendBtn").addEventListener("click", () => {
  if (step !== 3) return;
  const d = details();
  store.set("sbv-customer", { name: d.name, method: d.method, address: d.address, payment: d.payment });
  recordOrder(d);
  window.setTimeout(() => goStep(4), 500);
});

function resetOrder() {
  cart = [];
  step = 1;
  $("notes").value = "";
  $("requestedDate").value = "";
  cartChanged();
}
$("newOrderBtn").addEventListener("click", () => {
  resetOrder();
  closeDialog();
  $("menu").scrollIntoView();
});

$("orderForm").addEventListener("change", (event) => {
  if (event.target.name !== "fulfillment") return;
  $("addressField").hidden = event.target.value !== "delivery";
});


/* ---------- Movimiento ---------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let revealObserver = null;

function splitWords(el, html) {
  const holder = document.createElement("div");
  holder.innerHTML = html;
  let i = 0;
  const wrap = (node) => {
    if (node.nodeType === 3) {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part.trim()) { frag.append(part); return; }
        const span = document.createElement("span");
        span.className = "w";
        span.style.setProperty("--i", i++);
        span.textContent = part;
        frag.append(span);
      });
      node.replaceWith(frag);
    } else [...node.childNodes].forEach(wrap);
  };
  [...holder.childNodes].forEach(wrap);
  el.replaceChildren(...holder.childNodes);
}

function renderRibbon() {
  const names = PRODUCTS.map((p) => `<span>${p.name[lang]}</span><i></i>`).join("");
  $("ribbon").innerHTML = names.repeat(4);
}

function renderGallery() {
  const shots = ["parfait-mora", "arroz-con-leche", "gelatina-mosaico", "cheesecake-mango", "carlota-limon", "mousse-maracuya"];
  const html = shots.map((name) => `<figure><img src="assets/${name}.jpg" alt="" loading="lazy" /></figure>`).join("");
  $("galleryTrack").innerHTML = html + html;
}

function observeReveals() {
  const items = document.querySelectorAll(".rv:not(.in)");
  if (reduceMotion || !("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("in", "done")); return; }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        window.setTimeout(() => entry.target.classList.add("done"), 1500);
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  }
  items.forEach((el) => revealObserver.observe(el));
}

function flyToCart(img) {
  if (reduceMotion || !img || !img.animate) return;
  const from = img.getBoundingClientRect();
  const target = ($("cartBar").hidden ? document.querySelector(".header-actions .count") : $("cartBar")).getBoundingClientRect();
  const ghost = img.cloneNode();
  ghost.className = "fly";
  ghost.removeAttribute("loading");
  const startX = from.left + from.width / 2 - 42;
  const startY = from.top + from.height / 2 - 42;
  const endX = target.left + Math.min(60, target.width / 2) - 42;
  const endY = target.top + target.height / 2 - 42;
  ghost.style.left = `${startX}px`;
  ghost.style.top = `${startY}px`;
  document.body.append(ghost);
  ghost.animate(
    [
      { transform: "translate(0, 0) scale(1.5)", opacity: 0.2 },
      { transform: `translate(${(endX - startX) * 0.4}px, ${(endY - startY) * 0.25 - 60}px) scale(1.2)`, opacity: 1, offset: 0.35 },
      { transform: `translate(${endX - startX}px, ${endY - startY}px) scale(0.25)`, opacity: 0.6 },
    ],
    { duration: 850, easing: "cubic-bezier(0.3, 0.7, 0.2, 1)" }
  ).onfinish = () => ghost.remove();
}

function initMotion() {
  const header = document.querySelector(".site-header");
  const stage = $("heroStage");
  const story = document.querySelector(".story-photo img");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      $("scrollBar").style.setProperty("--p", max > 0 ? Math.min(1, y / max) : 0);
      header.classList.toggle("scrolled", y > 40);
      if (!reduceMotion) {
        stage.style.setProperty("--sy", Math.min(y, 900) / 160);
        if (story) {
          const r = story.getBoundingClientRect();
          const offset = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
          story.style.transform = `translateY(${offset * -34}px)`;
        }
      }
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelector(".hero").addEventListener("pointermove", (event) => {
      stage.style.setProperty("--mx", (event.clientX / window.innerWidth - 0.5).toFixed(3));
      stage.style.setProperty("--my", (event.clientY / window.innerHeight - 0.5).toFixed(3));
    });
  }
}

/* Vitrina de la portada: rota los seis postres */
const HERO_ORDER = ["passion", "parfait", "gelatin", "mango", "carlota", "rice"];
const HALO = { passion: "#ffc93c", parfait: "#b874e0", gelatin: "#ff8fa8", mango: "#ffa94d", carlota: "#d3e58a", rice: "#f3deb0" };
let heroIndex = 0;

function buildHero() {
  document.querySelectorAll("#heroStage .shape-in").forEach((slot) => {
    slot.innerHTML = HERO_ORDER.map((pid) => `<img src="assets/${product(pid).img}" alt="" data-pid="${pid}" />`).join("");
  });
  $("heroDots").innerHTML = HERO_ORDER.map(() => "<i></i>").join("");
}

function showHero() {
  document.querySelectorAll("#heroStage .shape-in").forEach((slot) => {
    const pid = HERO_ORDER[(heroIndex + Number(slot.dataset.slot)) % HERO_ORDER.length];
    slot.querySelectorAll("img").forEach((img) => img.classList.toggle("on", img.dataset.pid === pid));
  });
  const current = HERO_ORDER[heroIndex];
  $("heroStage").style.setProperty("--halo", HALO[current]);
  $("heroTagName").textContent = product(current).name[lang];
  $("heroTagPrice").textContent = `${t("from")} ${money(SIZES[0].price)}`;
  const tag = $("heroTag");
  tag.classList.remove("swap");
  void tag.offsetWidth;
  tag.classList.add("swap");
  [...$("heroDots").children].forEach((dot, i) => dot.classList.toggle("on", i === heroIndex));
}

function startHero() {
  buildHero();
  showHero();
  if (reduceMotion) return;
  window.setInterval(() => {
    if (document.hidden) return;
    heroIndex = (heroIndex + 1) % HERO_ORDER.length;
    showHero();
  }, 3200);
}

/* ---------- Idioma e inicio ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  $("langToggle").textContent = lang === "es" ? "EN" : "ES";
  $("langToggle").setAttribute("aria-label", t("langLabel"));
  document.querySelectorAll("[data-t]").forEach((el) => {
    const value = T[lang][el.dataset.t];
    if (typeof value === "string") el.textContent = value;
  });
  document.querySelectorAll("[data-th]").forEach((el) => { el.innerHTML = T[lang][el.dataset.th]; });
  splitWords($("heroTitle"), T[lang].heroTitle);
  renderRibbon();
  if ($("heroDots").children.length) showHero();
  renderMenu();
  cartChanged();
  if ($("orderDialog").open) goStep(step === 4 ? 4 : step);
}
$("langToggle").addEventListener("click", () => {
  lang = lang === "es" ? "en" : "es";
  store.set("sbv-lang", lang);
  applyLang();
});

(function init() {
  $("requestedDate").min = minDate();
  const saved = store.get("sbv-customer", null);
  if (saved) {
    $("customerName").value = saved.name || "";
    $("deliveryAddress").value = saved.address || "";
    if (saved.method === "pickup") $("fulfillPickup").checked = true;
    if (saved.method === "delivery") { $("fulfillDelivery").checked = true; $("addressField").hidden = false; }
    if (saved.payment === "zelle") $("payZelle").checked = true;
    if (saved.payment === "cash") $("payCash").checked = true;
  }
  renderGallery();
  applyLang();
  startHero();
  initMotion();
  observeReveals();
})();
