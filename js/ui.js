//UI rendering logic
const transactionListEl = document.getElementById("transaction-list");
const emptyStateEl = document.getElementById("empty-state");
const totalIncomeEl = document.getElementById("total-income");
const totalExpenseEl = document.getElementById("total-expense");
const balanceEl = document.getElementById("balance");

//Render all transactions
function renderTransactions(transactions) {
    transactionListEl.innerHTML = "";

    if (transactions.length === 0) {
        emptyStateEl.style.display = "block";
        updateSummary([]);
        return
    }

    emptyStateEl.style.display = "none";

    transactions.forEach(tx => {
        const txItem = createTransactionElement(tx);
        transactionListEl.appendChild(txItem);
    });

    updateSummary(transactions);
}

//Create transaction card
function createTransactionElement(tx) {
    const li = document.createElement("li");
    li.classList.add("transaction-card", tx.type);

    li.innerHTML = `
    <div class="tranaction-info">
    <span clas="transaction-title">${tx.title}</span>
    <span class="transaction-meta">${tx.category} • ${formateDate(tx.date)}</span>
    </div>
    
    <div class="transaction-right">
    <span class="transaction-amount">
    ${tx.type === "expense" ? "-" : "+"}₹${tx.amount}</span>
    <button class="transaction-delete" data-id=${tx.id}>  🗑️</button>
    </div>
    `;
    return li;
}

function updateSummary(transactions) {
    let income = 0;
    let expense = 0;

    transactions.forEach(tx => {
        if (tx.type === "income") {
            income += tx.amount
        } else {
            expense += tx.amount
        }
    });

    totalIncomeEl.textContent = `₹${income}`;
    totalExpenseEl.textContent = `₹${expense}`;
    balanceEl.textContent = `₹${income - expense}`;
}

function formateDate(dateString) {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString();
}