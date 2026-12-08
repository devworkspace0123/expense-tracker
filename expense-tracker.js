let type = document.querySelector('.category')

let quantity = document.querySelector('.amount');

const addBtn = document.querySelector('.add');
const viewBtn = document.querySelector('.view');
const results = document.querySelector('.result');


const expenses = [
];
//Add Expenses
function addExpense(){
    const typeValue = type.value;
    const quantityValue = Number(quantity.value);
    expenses.push(
        {
            Category: typeValue,
            Amount: quantityValue,
        }
    )
    type.value = '';
    quantity.value = '';

}
addBtn.addEventListener('click', () => {
    addExpense();
});

//
function viewExpense(){
    if (expenses.length === 0){
        results.innerHTML = 'No expenses found.';
    }else{
        results.innerHTML = `<h3>Your Expenses: </h3>`
        expenses.forEach((expense) => {
            results.innerHTML += `
            <div class="expense">
            <p>Category: ${expense.Category}</p>
            <p>Amount: $${expense.Amount}</p>
    </div>
`;
        })
    }
}
viewBtn.addEventListener('click', () => {
    viewExpense();
})




