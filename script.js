const form = document.querySelector("#tip-form");
const billInput = document.querySelector("#bill-amount");
const tipResult = document.querySelector("#tip-result");
const totalResult = document.querySelector("#total-result");
const themePreference = document.querySelector("#theme-preference");
const themeStorageKey = "tip-calculator-theme";
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themePreference.value = theme;
}

const savedTheme = localStorage.getItem(themeStorageKey);
setTheme(savedTheme === "dark" ? "dark" : "light");

function updateResults() {
  const bill = Number(billInput.value);
  const selectedTip = form.elements.tip.value;
  const tipRate = Number(selectedTip) / 100;
  const validBill = billInput.value !== "" && Number.isFinite(bill) && bill >= 0;
  const tip = validBill ? bill * tipRate : 0;

  tipResult.value = currency.format(tip);
  totalResult.value = currency.format(validBill ? bill + tip : 0);
}

form.addEventListener("input", updateResults);
form.addEventListener("change", updateResults);
themePreference.addEventListener("change", () => {
  setTheme(themePreference.value);
  localStorage.setItem(themeStorageKey, themePreference.value);
});
