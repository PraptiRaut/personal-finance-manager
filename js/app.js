const transactionForm = document.getElementById("transaction-form");
const titleInput = document.getElementById("transaction-title");
const amountInput = document.getElementById("transaction-amount");
const typeInput = document.getElementById("transaction-type");
const categoryInput = document.getElementById("transaction-category");
const dateInput = document.getElementById("transaction-date");

//Load transactions on page load
document.addEventListener("DOMContentLoaded", () => {
    renderTransactions(getTransactions());
});

//Handle form submission
transactionForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);

    if (!title || amount <= 0) {
        alert("Please enter valid title and amount");
        return;
    }

    addTransaction({
        title,
        amount,
        type: typeInput.value,
        category: categoryInput.value,
        date: dateInput.value
    });

    renderTransactions(getTransactions());
    tranactionForm.reset();
})