// Get Elements
const form = document.getElementById("transaction-form");
const transactionList = document.getElementById("transaction-list");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const filter = document.getElementById("filter");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let editIndex = -1;

// Save to Local Storage
function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Display Transactions
function displayTransactions(data = transactions) {

    transactionList.innerHTML = "";

    data.forEach((item, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.date}</td>
            <td>${item.type}</td>
            <td>${item.category}</td>
            <td>${item.description}</td>
            <td>₹${item.amount}</td>
            <td>
                <button class="edit-btn" onclick="editTransaction(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteTransaction(${index})">Delete</button>
            </td>
        `;

        transactionList.appendChild(row);

    });

    updateSummary();
}

// Update Summary
function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(item => {

        if (item.type === "Income") {
            totalIncome += Number(item.amount);
        } else {
            totalExpense += Number(item.amount);
        }

    });

    income.textContent = "₹" + totalIncome;
    expense.textContent = "₹" + totalExpense;
    balance.textContent = "₹" + (totalIncome - totalExpense);

}

// Add / Update Transaction
form.addEventListener("submit", function(e){

    e.preventDefault();

    const type = document.getElementById("type").value;
    const description = document.getElementById("description").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    const transaction = {
        type,
        description,
        amount,
        category,
        date
    };

    if(editIndex === -1){

        transactions.push(transaction);

    }else{

        transactions[editIndex] = transaction;
        editIndex = -1;

    }

    saveTransactions();
    displayTransactions();

    form.reset();

});

// Delete Transaction
function deleteTransaction(index){

    if(confirm("Delete this transaction?")){

        transactions.splice(index,1);

        saveTransactions();

        displayTransactions();

    }

}

// Edit Transaction
function editTransaction(index){

    const item = transactions[index];

    document.getElementById("type").value = item.type;
    document.getElementById("description").value = item.description;
    document.getElementById("amount").value = item.amount;
    document.getElementById("category").value = item.category;
    document.getElementById("date").value = item.date;

    editIndex = index;

}

// Filter Category
filter.addEventListener("change", function(){

    const value = filter.value;

    if(value === "All"){

        displayTransactions();

    }else{

        const filtered = transactions.filter(item => item.category === value);

        displayTransactions(filtered);

    }

});

// Load Data
displayTransactions();