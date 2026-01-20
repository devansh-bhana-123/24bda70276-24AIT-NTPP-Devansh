let balance = Number(localStorage.getItem("bankBalance")) || 1000;

const balanceDisplay = document.getElementById("balance-display");
const amountInput = document.getElementById("amount");
const errorMessage = document.getElementById("error-message");
const form = document.getElementById("banking-form");

const render = () => {
  balanceDisplay.textContent = `Balance: $${balance.toFixed(2)}`;
  localStorage.setItem("bankBalance", balance);
};

const isValid = (amount) => amount > 0 && Number.isFinite(amount);

const showError = (msg) => {
  errorMessage.textContent = msg;
  errorMessage.style.display = "block";
};

const clearError = () => {
  errorMessage.style.display = "none";
};

const processTransaction = (type) => {
  const amount = Number(amountInput.value);

  if (!isValid(amount)) {
    showError("Invalid amount!");
    return;
  }

  if (type === "withdraw" && amount > balance) {
    showError("Insufficient funds!");
    return;
  }

  balance += type === "deposit" ? amount : -amount;
  amountInput.value = "";
  clearError();
  render();
};

form.addEventListener("click", (e) => {
  const action = e.target.dataset.action;
  if (!action) return;
  e.preventDefault();
  processTransaction(action);
});

amountInput.addEventListener("input", () => {
  isValid(Number(amountInput.value)) ? clearError() : showError("Invalid amount!");
});

render();
