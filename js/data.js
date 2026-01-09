//Transaction data model
const STORAGE_KEY = "finance_manager_transactions";

//get transactions
function getTransactions() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

//save transactions
function saveTransactions(transactions) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

//create transaction object
function createTransaction({ title, amount, type, category, date }) {
    return {
        id: Date.now(),
        title: title.trim(),
        amount: Number(amount),
        type,
        category,
        date,
        createdAt: new Date().toISOString()
    };
}

//add transaction
function addTransaction(transactionData) {
    const transactions = getTransactions();
    const newTransaction = createTransaction(transactionData);
    transactions.push(newTransaction);
    saveTransactions(transactions);
    return newTransaction;
}

//delete transaction
function deleteTransaction(transactionId) {
    const transactions = getTransactions();
    const updatedTransactions = transactions.filter(tx => tx.id !== transactionId);
    saveTransactions(updatedTransactions);
}