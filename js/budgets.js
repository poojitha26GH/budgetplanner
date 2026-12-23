import {
    getBudgets,
    saveBudgets,
    getTransactions,
    money
} from "./storage.js";

export function initBudgets() {

    const form = document.querySelector("#budget-form");
    const list = document.querySelector("#budget-list");

    if (!form || !list) {
        console.error("Budget form or list not found.");
        return;
    }

    const month = new Date().toISOString().slice(0, 7);

    function render() {

        list.innerHTML = "";

        const budgets = getBudgets();
        const transactions = getTransactions();
        const monthlyBudgets = budgets[month] || {};

        for (const category of Object.keys(monthlyBudgets).sort()) {

            const limit = Number(monthlyBudgets[category]);

            const spent = transactions
                .filter(x =>
                    x.type === "expense" &&
                    x.category === category &&
                    x.date.startsWith(month)
                )
                .reduce((sum, x) => sum + Number(x.amount), 0);

            const remaining = limit - spent;
            const percentage = limit > 0 ? spent / limit * 100 : 0;

            const row = document.createElement("div");
            row.className = "budget-row";

            const name = document.createElement("h3");
            name.textContent = category;

            const details = document.createElement("p");
            details.textContent =
                `Spent: ${money(spent)} | Limit: ${money(limit)}`;

            const remainingText = document.createElement("p");
            remainingText.textContent =
                `Remaining: ${money(remaining)}`;

            const bar = document.createElement("div");
            bar.className = "budget-progress";

            const fill = document.createElement("div");
            fill.className = "budget-progress-bar";
            fill.style.width = Math.min(100, percentage) + "%";

            if (percentage >= 100) {
                fill.style.background = "#d34b4b";
            } else if (percentage >= 80) {
                fill.style.background = "#e6a23c";
            }

            bar.appendChild(fill);

            const warning = document.createElement("p");

            if (percentage >= 100) {
                warning.textContent = "Budget exceeded!";
                warning.className = "budget-exceeded";
            } else if (percentage >= 80) {
                warning.textContent = "Warning: 80% of budget used!";
                warning.className = "budget-warning";
            } else {
                warning.textContent = "You are within your budget.";
            }

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Remove Budget";
            deleteButton.type = "button";

            deleteButton.addEventListener("click", () => {
                delete monthlyBudgets[category];
                budgets[month] = monthlyBudgets;
                saveBudgets(budgets);
                render();
            });

            row.append(
                name,
                details,
                remainingText,
                bar,
                warning,
                deleteButton
            );

            list.appendChild(row);
        }

        if (Object.keys(monthlyBudgets).length === 0) {
            list.textContent = "No budgets added yet.";
        }
    }

    form.addEventListener("submit", event => {

        event.preventDefault();

        const category =
            document.querySelector("#budget-category").value;

        const limit =
            Number(document.querySelector("#budget-limit").value);

        if (!category || !Number.isFinite(limit) || limit <= 0) {
            alert("Please enter a valid budget.");
            return;
        }

        const budgets = getBudgets();

        if (!budgets[month]) {
            budgets[month] = {};
        }

        budgets[month][category] = limit;

        saveBudgets(budgets);

        form.reset();
        render();
    });

    window.addEventListener("budget-planner:refresh", render);

    render();
}