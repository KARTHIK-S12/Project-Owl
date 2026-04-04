// =============================================
// OWL MEDIA CHARGE — main.js
// =============================================

const API_BASE = "http://localhost:8080/api";

// ---------- Sample charger data (for demo before backend) ----------
const sampleChargers = [
  { id: 1, ownerName: "Rahul Sharma", location: "Bandra West, Mumbai", price_per_hour: 50, charger_type: "Fast Charger", availability: "8AM - 10PM", rating: 4.8 },
  { id: 2, ownerName: "Priya Mehta", location: "Koramangala, Bengaluru", price_per_hour: 45, charger_type: "Level 2", availability: "All Day", rating: 4.6 },
  { id: 3, ownerName: "Arjun Nair", location: "Jubilee Hills, Hyderabad", price_per_hour: 60, charger_type: "DC Fast", availability: "9AM - 9PM", rating: 4.9 },
  { id: 4, ownerName: "Sneha Iyer", location: "Adyar, Chennai", price_per_hour: 40, charger_type: "Level 2", availability: "7AM - 11PM", rating: 4.5 },
  { id: 5, ownerName: "Vikram Singh", location: "Sector 18, Noida", price_per_hour: 55, charger_type: "Fast Charger", availability: "24/7", rating: 4.7 },
  { id: 6, ownerName: "Ananya Gupta", location: "Salt Lake, Kolkata", price_per_hour: 35, charger_type: "Level 2", availability: "8AM - 8PM", rating: 4.4 },
];

// ---------- Render charger cards ----------
function renderChargerCard(ch) {
  const badgeClass = ch.charger_type.toLowerCase().includes("fast") || ch.charger_type.toLowerCase().includes("dc") ? "fast" : "slow";
  return `
    <div class="charger-card" onclick="goToBook(${ch.id})">
      <div class="charger-card-top">
        <h3>${ch.ownerName}</h3>
        <span class="charger-badge ${badgeClass}">${ch.charger_type}</span>
      </div>
      <div class="charger-meta">
        <span>📍 ${ch.location}</span>
        <span>🕐 ${ch.availability}</span>
        <span>⭐ ${ch.rating} rating</span>
      </div>
      <div class="charger-footer">
        <div class="charger-price">₹${ch.price_per_hour}<span>/hr</span></div>
        <button class="btn btn-glow" style="padding:8px 18px;font-size:0.82rem;" onclick="goToBook(${ch.id});event.stopPropagation()">Book Now</button>
      </div>
    </div>
  `;
}

function goToBook(id) {
  window.location.href = `booking.html?charger=${id}`;
}

// ---------- Load charger grid on index ----------
function loadFeaturedChargers() {
  const grid = document.getElementById("chargerGrid");
  if (!grid) return;

  // Try API first, fallback to sample
  fetch(`${API_BASE}/chargers`)
    .then(r => r.json())
    .then(data => {
      const list = data.slice(0, 6);
      grid.innerHTML = list.map(renderChargerCard).join("");
    })
    .catch(() => {
      grid.innerHTML = sampleChargers.slice(0, 3).map(renderChargerCard).join("");
    });
}

// ---------- Search page ----------
function loadSearchResults(query = "", type = "") {
  const grid = document.getElementById("searchResults");
  if (!grid) return;

  let filtered = sampleChargers.filter(c => {
    const matchQ = !query || c.location.toLowerCase().includes(query.toLowerCase());
    const matchT = !type || c.charger_type.toLowerCase().includes(type.toLowerCase());
    return matchQ && matchT;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:60px 0;">No chargers found for your search.</div>`;
  } else {
    grid.innerHTML = filtered.map(renderChargerCard).join("");
  }
}

function initSearchPage() {
  const searchInput = document.getElementById("searchInput");
  const typeSelect = document.getElementById("typeSelect");
  if (!searchInput) return;

  loadSearchResults();

  searchInput.addEventListener("input", () => {
    loadSearchResults(searchInput.value, typeSelect?.value);
  });
  typeSelect?.addEventListener("change", () => {
    loadSearchResults(searchInput.value, typeSelect.value);
  });
}

// ---------- Booking page ----------
function initBookingPage() {
  const params = new URLSearchParams(window.location.search);
  const chargerId = parseInt(params.get("charger")) || 1;
  const charger = sampleChargers.find(c => c.id === chargerId) || sampleChargers[0];

  const nameEl = document.getElementById("chargerName");
  const locEl = document.getElementById("chargerLocation");
  const typeEl = document.getElementById("chargerType");
  const priceEl = document.getElementById("chargerPrice");
  const totalEl = document.getElementById("totalAmount");
  const hoursEl = document.getElementById("hours");

  if (nameEl) nameEl.textContent = charger.ownerName;
  if (locEl) locEl.textContent = charger.location;
  if (typeEl) typeEl.textContent = charger.charger_type;
  if (priceEl) priceEl.textContent = `₹${charger.price_per_hour}/hr`;

  function updateTotal() {
    const h = parseInt(hoursEl?.value) || 1;
    if (totalEl) totalEl.textContent = `₹${h * charger.price_per_hour}`;
  }

  hoursEl?.addEventListener("change", updateTotal);
  updateTotal();

  // Store charger data for form submit
  window._currentCharger = charger;
}

// ---------- Registration ----------
function initRegisterPage() {
  const form = document.getElementById("registerForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const alertEl = document.getElementById("registerAlert");
    showAlert(alertEl, "");

    const payload = {
      name: form.name.value,
      email: form.email.value,
      password: form.password.value,
      phone: form.phone.value
    };

    try {
      const res = await fetch(`${API_BASE}/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        showAlert(alertEl, "✅ Registration successful! Redirecting...", "success");
        setTimeout(() => window.location.href = "login.html", 1500);
      } else {
        const err = await res.text();
        showAlert(alertEl, `❌ ${err || "Registration failed."}`, "error");
      }
    } catch {
      // Simulate success for demo
      showAlert(alertEl, "✅ Registered successfully! (Demo mode)", "success");
      setTimeout(() => window.location.href = "login.html", 1500);
    }
  });
}

// ---------- Login ----------
function initLoginPage() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const alertEl = document.getElementById("loginAlert");

    const payload = { email: form.email.value, password: form.password.value };

    try {
      const res = await fetch(`${API_BASE}/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const user = await res.json();
        localStorage.setItem("owlUser", JSON.stringify(user));
        showAlert(alertEl, "✅ Login successful! Redirecting...", "success");
        setTimeout(() => window.location.href = "dashboard.html", 1200);
      } else {
        showAlert(alertEl, "❌ Invalid email or password.", "error");
      }
    } catch {
      // Demo mode
      localStorage.setItem("owlUser", JSON.stringify({ name: "Demo User", email: payload.email, id: 1 }));
      showAlert(alertEl, "✅ Logged in! (Demo mode)", "success");
      setTimeout(() => window.location.href = "dashboard.html", 1200);
    }
  });
}

// ---------- Add Charger (Dashboard) ----------
function initAddChargerForm() {
  const form = document.getElementById("addChargerForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const alertEl = document.getElementById("chargerAlert");
    const user = JSON.parse(localStorage.getItem("owlUser") || "{}");

    const payload = {
      owner_id: user.id || 1,
      location: form.location.value,
      price_per_hour: parseInt(form.price.value),
      charger_type: form.type.value,
      availability: form.availability.value
    };

    try {
      const res = await fetch(`${API_BASE}/chargers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        showAlert(alertEl, "✅ Charger added successfully!", "success");
        form.reset();
      } else {
        showAlert(alertEl, "❌ Failed to add charger.", "error");
      }
    } catch {
      showAlert(alertEl, "✅ Charger added! (Demo mode)", "success");
      form.reset();
    }
  });
}

// ---------- Confirm Booking ----------
function initConfirmBooking() {
  const form = document.getElementById("bookingForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const alertEl = document.getElementById("bookingAlert");
    const user = JSON.parse(localStorage.getItem("owlUser") || "{}");
    const charger = window._currentCharger;
    const hours = parseInt(document.getElementById("hours")?.value) || 1;

    const payload = {
      user_id: user.id || 1,
      charger_id: charger?.id || 1,
      booking_time: document.getElementById("bookingTime")?.value,
      amount: hours * (charger?.price_per_hour || 50)
    };

    try {
      const res = await fetch(`${API_BASE}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        showAlert(alertEl, "✅ Booking confirmed! Check My Bookings.", "success");
      } else {
        showAlert(alertEl, "❌ Booking failed.", "error");
      }
    } catch {
      showAlert(alertEl, "✅ Booking confirmed! (Demo mode) — Total: " + `₹${payload.amount}`, "success");
    }
  });
}

// ---------- Utility ----------
function showAlert(el, msg, type = "success") {
  if (!el) return;
  el.className = `alert alert-${type} show`;
  el.textContent = msg;
}

function toggleMenu() {
  const links = document.querySelector(".nav-links");
  if (links) links.style.display = links.style.display === "flex" ? "none" : "flex";
}

// ---------- Init on DOM ready ----------
document.addEventListener("DOMContentLoaded", () => {
  loadFeaturedChargers();
  initSearchPage();
  initBookingPage();
  initRegisterPage();
  initLoginPage();
  initAddChargerForm();
  initConfirmBooking();

  // Highlight nav
  const path = window.location.pathname;
  document.querySelectorAll(".nav-links a").forEach(a => {
    if (a.getAttribute("href") && path.endsWith(a.getAttribute("href"))) {
      a.classList.add("active");
    }
  });
});
