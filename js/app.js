import{initTransactions}from"./transactions.js";import{initBudgets}from"./budgets.js";import{renderDashboard}from"./dashboard.js";import{initReports}from"./reports.js";
function refresh(){renderDashboard();window.dispatchEvent(new Event("budget-planner:refresh"))}
initTransactions(refresh);initBudgets();initReports();renderDashboard();
