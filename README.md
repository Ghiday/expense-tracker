# expense-tracker

expense-tracker, its a tracker that track your expenses its add, delete, update, list, summary, budget, and export to a csv.  

how to download it: 

1. Download a code editor (vscode) 

2. download node.js.
  
3. download my code on github.
  
How to use it:  

(in the terminal always start with node index.js)

1. Use the command node index.js add --description "" --amount  --category: 

2. Use the command delete --id 1 or which id you want to delete to delete your expense collumn

3. Use the command update --id 1 or which id you want to update to update your expense collumn

4. Use the command list or list --category (your category name), to see all your expenses or filter on the category

5. Use the command summary or summary --month (your month number 1, 2, 3, etc), to see all of your summary of your expenses or on the month that you filtert too.

6. Use the command budget --month (your month) --set (how much your budget is), to make your budget on that month you also will see how much money you have left or if you exceed 5% of your budget you will get a warning.

7. Use the command export to export it into a Comma Separated Values (CSV).
