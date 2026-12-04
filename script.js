const expenseName= 
document.getElementById("expenseName");
console.log(expenseName.value);

const name=
document.getElementById("name");
console.log("name.value");

const catogory=
document.getElementById("catogory");
console.log("catogory.value");

const amount=
document.getElementById("amount");
console.log("amount.value");

const paymentmethod=
document.getElementById("paymentmethod");
console.log("paymentmethod.value");

const date=
document.getElementById("date");
console.log("date.value");

const expenseForm =
document.getElementById("expenseForm");

expenseForm.addEventListener("submit",
function(event){
    event.preventDefault();
    console.log("+ Add Expense button clicked!");

    const newRow=
    document.createElement("tr");
    
    newRow.innerHTML = `
    <td>${date.value}</td>
    <td>${expenseName.value}</td>
    <td>${amount.value}</td>
    <td><button type="button" class="delete-btn">Delete</button></td>
`;

document.getElementById("expenseList").appendChild(newRow);

expenseForm.reset();    }
);

const expenseList = document.getElementById("expenseList");
expenseList.addEventListener("click", function (event)  {
    if (event.target.classList.contains("delete-btn")){
        const row = event.target.closest("tr");
        row.remove();
    }
    }

);

//Monitor display elements
const totalIncomeEl = document.getElementById("totalIncome");
const totalExpenseEl = document.getElementById("totalExpense");
const netBalanceEl = document.getElementById("netBalance");

//Running Totals
let totalIncome = 0;
let totalExpense = 0;
 function updateMonitor(){
    totalIncomeEl.textContent = totalIncome.toFixed(2);
    totalExpenseEl.textContent = totalExpense.toFixed(2);
    netBalanceEl.textContent = (totalIncome- totalExpense).toFixed(2); 
 }

 //adding expense
 expenseForm.addEventListener("submit", function(event){
    event.preventDefault();

    const amt = parseFloat(amount.value) || 0;
    totalExpense += amt;
    updateMonitor();

 })
