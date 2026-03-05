const tg = window.Telegram?.WebApp;
tg?.ready();
tg?.expand();

const user = tg?.initDataUnsafe?.user;

const nameEl = document.getElementById("username");
const balEl = document.getElementById("balance");
const refEl = document.getElementById("refcount");

if (user) {
  nameEl.innerText = user.first_name;
} else {
  nameEl.innerText = "Preview";
}

// локальное хранилище
const uid = user?.id || "demo";
const balKey = "balance_" + uid;
const refKey = "refs_" + uid;

function getBalance() {
  return Number(localStorage.getItem(balKey) || "30");
}

function setBalance(v) {
  localStorage.setItem(balKey, v);
}

function getRefs() {
  return Number(localStorage.getItem(refKey) || "0");
}

function render() {
  balEl.innerText = getBalance();
  refEl.innerText = getRefs();
}

render();

// кнопка пополнения (тест)
document.querySelector(".deposit")?.addEventListener("click", () => {
  const b = getBalance() + 10;
  setBalance(b);
  render();
});

// копировать реф ссылку
window.copyLink = () => {
  const link = `https://t.me/YOUR_BOT?start=${uid}`;
  navigator.clipboard.writeText(link);
};

// поделиться
window.shareLink = () => {
  const link = `https://t.me/YOUR_BOT?start=${uid}`;
  tg.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(link)}`);
};