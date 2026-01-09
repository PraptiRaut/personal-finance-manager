const transactionForm = document.getElementById("transaction-form");
const titleInput = document.getElementById("transaction-title");
const amountInput = document.getElementById("transaction-amount");
const typeInput = document.getElementById("transaction-type");
const categoryInput = document.getElementById("transaction-category");
const dateInput = document.getElementById("transaction-date");
const filterType = document.getElementById("filter-type");
const filterCategory = document.getElementById("filter-category");
const filterMonth = document.getElementById("filter-month");
const themeToggleBtn = document.getElementById("theme-toggle");

//Load transactions on page load
document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("finance-theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        themeToggleBtn.textContent = "☀️";
    }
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

    filterType.value = "all";
    filterCategory.value = "all";
    filterMonth.value = "";
    renderTransactions(getTransactions());
    transactionForm.reset();
});

document.getElementById("transaction-list").addEventListener("click", function (e) {
    if (!e.target.classList.contains("transaction-delete")) return;
    const transactionId = Number(e.target.dataset.id);
    const confirmDelete = confirm("Are you sure you want to delete this transaction?");
    if (confirmDelete) {
        deleteTransaction(transactionId);
        filterType.value = "all";
        filterCategory.value = "all";
        filterMonth.value = "";
        renderTransactions(getTransactions());
    }
});

function applyFilters() {
    let transactions = getTransactions();

    if (filterType.value !== "all") {
        transactions = transactions.filter(tx => tx.type === filterType.value);
    }

    if (filterCategory.value !== "all") {
        transactions = transactions.filter(tx => tx.category === filterCategory.value);
    }

    if (filterMonth.value) {
        transactions = transactions.filter(tx => tx.date.startsWith(filterMonth.value));
    }

    renderTransactions(transactions);
}

filterType.addEventListener("change", applyFilters);
filterCategory.addEventListener("change", applyFilters);
filterMonth.addEventListener("change", applyFilters);

themeToggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    themeToggleBtn.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem(
        "finance-theme",
        isDark ? "dark" : "light"
    );
});