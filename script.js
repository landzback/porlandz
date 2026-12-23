// ====== DATA NOMINAL PER GAME ======
const NOMINALS = {
  "Mobile Legends": [
    { label: "86 Diamond", price: "Rp 20.000" },
    { label: "172 Diamond", price: "Rp 40.000" },
    { label: "257 Diamond", price: "Rp 60.000" },
    { label: "344 Diamond", price: "Rp 80.000" }
  ],
  "Free Fire": [
    { label: "70 Diamond", price: "Rp 10.000" },
    { label: "140 Diamond", price: "Rp 20.000" },
    { label: "355 Diamond", price: "Rp 50.000" },
    { label: "720 Diamond", price: "Rp 100.000" }
  ],
  "PUBG Mobile": [
    { label: "60 UC", price: "Rp 15.000" },
    { label: "325 UC", price: "Rp 75.000" },
    { label: "660 UC", price: "Rp 150.000" },
    { label: "1800 UC", price: "Rp 400.000" }
  ],
  "Valorant": [
    { label: "125 VP", price: "Rp 15.000" },
    { label: "400 VP", price: "Rp 45.000" },
    { label: "1000 VP", price: "Rp 110.000" },
    { label: "2050 VP", price: "Rp 220.000" }
  ],
  "Genshin Impact": [
    { label: "60 Crystal", price: "Rp 16.000" },
    { label: "300 Crystal", price: "Rp 80.000" },
    { label: "980 Crystal", price: "Rp 250.000" },
    { label: "1980 Crystal", price: "Rp 500.000" }
  ],
  "Honor of Kings": [
    { label: "40 Tokens", price: "Rp 15.000" },
    { label: "200 Tokens", price: "Rp 70.000" },
    { label: "500 Tokens", price: "Rp 175.000" },
    { label: "1000 Tokens", price: "Rp 350.000" }
  ]
};

// ====== LOADING SCREEN ======
window.addEventListener('load', () => {
  const loading = document.getElementById('loadingScreen');
  if (loading) setTimeout(() => loading.classList.add('hide'), 600);
});

// ====== MENU MOBILE ======
const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');
if (menuBtn && navMenu) {
  menuBtn.addEventListener('click', () => navMenu.classList.toggle('active'));
  navMenu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => navMenu.classList.remove('active'))
  );
}

// ====== TOAST ======
const toast = document.getElementById('toast');
const toastTitle = document.getElementById('toastTitle');
const toastMessage = document.getElementById('toastMessage');
let toastTimer;
function showToast(title, message) {
  toastTitle.textContent = title;
  toastMessage.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ====== MODAL TOP UP ======
const modal = document.getElementById('topupModal');
const modalClose = document.getElementById('modalClose');
const modalGame = document.getElementById('modalGame');
const modalTitle = document.getElementById('modalTitle');
const nominalGrid = document.getElementById('nominalGrid');
const orderBtn = document.getElementById('orderBtn');
const userIdInput = document.getElementById('userId');

let selectedGame = '';
let selectedNominal = null;

function openModal(game) {
  selectedGame = game;
  selectedNominal = null;
  modalGame.textContent = game;
  modalTitle.textContent = 'Top Up ' + game;
  userIdInput.value = '';
  renderNominals(game);
  modal.classList.add('show');
}

function renderNominals(game) {
  const list = NOMINALS[game] || [];
  nominalGrid.innerHTML = '';
  list.forEach(item => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nominal';
    btn.innerHTML = `<strong>${item.label}</strong><small>${item.price}</small>`;
    btn.addEventListener('click', () => {
      nominalGrid.querySelectorAll('.nominal').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedNominal = item;
    });
    nominalGrid.appendChild(btn);
  });
}

document.querySelectorAll('.game-card').forEach(card => {
  card.addEventListener('click', () => openModal(card.dataset.game));
});

if (modalClose) modalClose.addEventListener('click', () => modal.classList.remove('show'));
if (modal) modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('show');
});

// ====== ORDER ======
if (orderBtn) {
  orderBtn.addEventListener('click', () => {
    const uid = userIdInput.value.trim();
    if (!uid) return showToast('Gagal', 'Masukkan ID / User ID dulu.');
    if (!selectedNominal) return showToast('Gagal', 'Pilih nominal top up dulu.');

    modal.classList.remove('show');
    showToast(
      'Pesanan dibuat',
      `${selectedGame} • ${selectedNominal.label} • ID: ${uid}`
    );
  });
}