const MENU_DATA = {
  grill: [
    {
      name: "Makweng Braai Platter for Two",
      desc: "Flame-grilled T-bone steak, boerewors, 2 lamb chops, pap, and house chakalaka.",
      price: "R280"
    },
    {
      name: "Signature 400g T-Bone Steak",
      desc: "Basted in smoky braai spice, served with pap or chips and grilled onions.",
      price: "R175"
    },
    {
      name: "Boerewors & Pap Bowl",
      desc: "Traditional farm-style boerewors coiled over hot coals with chakalaka.",
      price: "R95"
    },
    {
      name: "Peri-Peri Chicken Wings (8pc)",
      desc: "Char-grilled wings glazed in mild or hot peri-peri sauce.",
      price: "R110"
    }
  ],
  drinks: [
    {
      name: "Local Lagers & Ciders (Bucket of 6)",
      desc: "Castle Lite, Black Label, Savanna Dry, or Hunters Gold served ice-cold.",
      price: "R190"
    },
    {
      name: "Hennessy VS (750ml + Mixers)",
      desc: "Served with 4 mixers of your choice and an ice bucket.",
      price: "R1,150"
    },
    {
      name: "Johnnie Walker Black (750ml + Mixers)",
      desc: "Served with 4 mixers and fresh garnish.",
      price: "R950"
    },
    {
      name: "Craft Gin & Tonic Jug",
      desc: "Infused with citrus, rosemary, and Indian tonic.",
      price: "R165"
    }
  ],
  cocktails: [
    {
      name: "Makweng Sunset",
      desc: "Spiced rum, passionfruit, fresh lime, and ginger beer.",
      price: "R85"
    },
    {
      name: "Marula Cream Espresso",
      desc: "Amarula, espresso shot, and vodka shaken over ice.",
      price: "R90"
    },
    {
      name: "Soweto Mule",
      desc: "Vodka, fresh mint, lime, and fiery ginger beer.",
      price: "R80"
    },
    {
      name: "Zero-Proof Berry Spritz",
      desc: "Mixed berries, mint, lemon, and sparkling tonic.",
      price: "R55"
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Menu tabs
  const menuList = document.getElementById("menu-list");
  const tabBtns = document.querySelectorAll(".tab-btn");

  function renderMenu(category) {
    const items = MENU_DATA[category] || [];
    menuList.innerHTML = items
      .map(
        (item) => `
      <div class="menu-item">
        <div>
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
        </div>
        <span class="menu-price">${item.price}</span>
      </div>
    `
      )
      .join("");
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderMenu(btn.dataset.category);
    });
  });

  renderMenu("grill");

  // Booking Modal
  const modal = document.getElementById("booking-modal");
  const openBtns = [
    document.getElementById("open-booking-nav"),
    document.getElementById("open-booking-hero"),
    document.getElementById("open-booking-visit"),
    document.getElementById("open-booking-vip")
  ].filter(Boolean);
  const closeBtn = document.getElementById("close-booking-modal");
  const doneBtn = document.getElementById("done-booking");
  const form = document.getElementById("booking-form");
  const successBox = document.getElementById("booking-success");
  const summaryEl = document.getElementById("booking-summary");
  const dateInput = document.getElementById("booking-date");

  if (dateInput) {
    dateInput.valueAsDate = new Date();
  }

  function openModal() {
    modal.hidden = false;
    form.hidden = false;
    successBox.hidden = true;
  }

  function closeModal() {
    modal.hidden = true;
  }

  openBtns.forEach((btn) => btn.addEventListener("click", openModal));
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (doneBtn) doneBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("guest-name").value.trim();
    const guests = document.getElementById("guest-count").value;
    const date = document.getElementById("booking-date").value;
    const time = document.getElementById("booking-time").value;

    summaryEl.textContent = `Thank you, ${name}! Your table for ${guests} on ${date} at ${time} is requested. Our host will confirm via WhatsApp shortly.`;
    form.hidden = true;
    successBox.hidden = false;
    form.reset();
  });
});
