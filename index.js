const args = process.argv[2];
const fs = require('fs');
let expenses = [];
let budget = {};

if (fs.existsSync('expense.json')) {
    const data = fs.readFileSync('expense.json');
    expenses = JSON.parse(data);
} else {
    fs.writeFileSync('expense.json', JSON.stringify([]));
    expenses = [];
}

if (fs.existsSync('budget.json')) {
    const data = fs.readFileSync('budget.json');
    budget = JSON.parse(data);
} else {
    fs.writeFileSync('budget.json', JSON.stringify({}));
    budget = {};
}
 
switch (args) {
    case 'add': {
        let description = process.argv[4] 
        let amount = process.argv[6];
        let category = process.argv[8];
        const date = new Date();
        
        if(description === undefined || amount === undefined || category === undefined){
            return console.log('Please provide both description and amount for the expense.');
        }

        const expense = {
            description: description,
            amount: parseFloat(amount),
            category: category,
            id: expenses.length + 1,
            month: date.getMonth() + 1
        }
        expenses.push(expense);
        fs.writeFileSync('expense.json', JSON.stringify(expenses));

        break;
    };
    case 'update': {
        let id = process.argv[4];
        let description = process.argv[6]
        let amount = process.argv[8]

        const expenseToUpdate = expenses.find(exp => exp.id === parseInt(id));
        if (expenseToUpdate) {
            expenseToUpdate.description = description;
            expenseToUpdate.amount = parseFloat(amount);
            fs.writeFileSync('expense.json', JSON.stringify(expenses));
        } else {
            console.log(`Expense with ID ${id} not found.`);
        }
        break;
    };
    case 'delete': {
        let idToDelete = process.argv[4];

        expenses = expenses.filter(exp => exp.id !== parseInt(idToDelete));
        fs.writeFileSync('expense.json', JSON.stringify(expenses));
        break;
    };
    case  'list': {

        let category = process.argv[4];

        if (category !== undefined) {
            expenses = expenses.filter(exp => exp.category === category);
            expenses.forEach(exp => {
                console.log(`ID: ${exp.id}, Description: ${exp.description}, Amount: ${exp.amount} Category: ${exp.category}, Month: ${exp.month}`);
            });
        } else {
            expenses.forEach(exp => {
                console.log(`ID: ${exp.id}, Description: ${exp.description}, Amount: ${exp.amount} Category: ${exp.category}, Month: ${exp.month}`);
            });
        }
        break;
    };
    case 'summary': {
        let totalMonth = process.argv[4];

        if (totalMonth !== undefined){
            expenses = expenses.filter(exp => exp.month === parseInt(totalMonth));
            const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);
            console.log(`Total Expenses of this month: ${totalAmount}`);

        }else{
            const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);
            console.log(`Total Expenses: ${totalAmount}`);
        }

        break
    };

    case 'budget': {
        let month = process.argv[4];

        budget[month] = parseFloat(process.argv[6]);
        let totalAmount = 0

        if (month !== undefined){
            expenses = expenses.filter(exp => exp.month === parseInt(month));
            totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);
            console.log(`Total Expenses of this month: ${totalAmount}`);
        }

        if (budget[month] - totalAmount <= budget[month] * 0.05) {
            console.log(`You have exceeded your budget for month ${month}.`);
        }
        
        
        console.log(`Budget: ${budget[month]}`);
        console.log(`Total Expenses: ${totalAmount}`);
        console.log(`Remaining: ${budget[month] - totalAmount}`);
        fs.writeFileSync('budget.json', JSON.stringify(budget));
        break
    }

    case 'export': {
        let csvContent = 'id,description,amount,category,month\n';
        expenses.forEach(exp => {
            csvContent += `${exp.id},${exp.description},${exp.amount},${exp.category},${exp.month}\n`;
        });
        fs.writeFileSync('expenses.csv', csvContent);
    }
}