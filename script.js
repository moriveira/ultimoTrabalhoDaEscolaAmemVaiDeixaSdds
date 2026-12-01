// Configure o número da pizzaria abaixo antes da apresentação.
const WHATSAPP_NUMBER = "5511937586095"; // Ex.: 5511999999999 (somente números)

function openWhatsApp(message = "Olá! Gostaria de fazer um pedido.") {
  if (!WHATSAPP_NUMBER) {
    alert("Configure o número do WhatsApp no arquivo script.js (variável WHATSAPP_NUMBER) para ativar os pedidos.");
    return;
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}

document.querySelectorAll("[data-whatsapp]").forEach(el => {
  el.addEventListener("click", e => { e.preventDefault(); openWhatsApp(); });
});
document.querySelectorAll(".order-btn").forEach(btn => {
  btn.addEventListener("click", () => openWhatsApp(`Olá! Gostaria de pedir: ${btn.dataset.item}.`));
});

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".food-card").forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
