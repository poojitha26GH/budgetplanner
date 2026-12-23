export const getTransactions=()=>{try{return JSON.parse(localStorage.getItem("budgetPlanner.transactions")||"[]")}catch{return []}};
export const saveTransactions=x=>localStorage.setItem("budgetPlanner.transactions",JSON.stringify(x));
export const getBudgets=()=>{try{return JSON.parse(localStorage.getItem("budgetPlanner.budgets")||"{}")}catch{return {}}};
export const saveBudgets=x=>localStorage.setItem("budgetPlanner.budgets",JSON.stringify(x));
export const money=x=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2}).format(x);
