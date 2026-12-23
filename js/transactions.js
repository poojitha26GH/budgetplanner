import {
    getTransactions,
    saveTransactions,
    money
} from "./storage.js";

export function initTransactions(onChange) {

    const form = document.querySelector("#transaction-form");
    const tbody = document.querySelector("#transaction-list");
    const empty = document.querySelector("#empty-state");
    const filter = document.querySelector("#filter-type");
    const msg = document.querySelector("#form-message");
    const date = document.querySelector("#date");

    date.value = new Date().toISOString().slice(0, 10);

    function render() {

        const items = getTransactions()
            .filter(x =>
                filter.value === "all" || x.type === filter.value
            )
            .sort((a, b) => b.date.localeCompare(a.date));

        tbody.innerHTML = "";

        empty.hidden = items.length > 0;

        for (const x of items) {

            const tr = document.createElement("tr");

            const values = [
                x.description,
                x.category,
                x.date
            ];

            for (const value of values) {
                const td = document.createElement("td");
                td.textContent = value;
                tr.append(td);
            }

            const type = document.createElement("td");
            const pill = document.createElement("span");

            pill.className = "pill " + x.type;
            pill.textContent = x.type;

            type.append(pill);
            tr.append(type);

            const amount = document.createElement("td");
            amount.textContent = money(x.amount);
            tr.append(amount);

            // Delete button
            const action = document.createElement("td");
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.type = "button";
            deleteButton.className = "delete-button";

            deleteButton.addEventListener("click", () => {

                const confirmed = confirm(
                    `Delete transaction "${x.description}"?`
                );

                if (!confirmed) return;

                const updated = getTransactions()
                    .filter(item => item.id !== x.id);

                saveTransactions(updated);

                render();
                onChange();

                msg.textContent = "Transaction deleted successfully!";
            });

            action.append(deleteButton);
            tr.append(action);

            tbody.append(tr);
        }
    }

    form.addEventListener("submit", event => {

        event.preventDefault();

        const data = new FormData(form);

        const description = String(
            data.get("description") || ""
        ).trim();

        const amount = Number(data.get("amount"));
        const type = data.get("type");
        const category = data.get("category");
        const transactionDate = data.get("date");

        if (!description) {
            msg.textContent = "Please enter a description.";
            return;
        }

        if (!Number.isFinite(amount) || amount <= 0) {
            msg.textContent = "Enter an amount greater than zero.";
            return;
        }

        if (!["income", "expense"].includes(type)) {
            msg.textContent = "Please select a valid transaction type.";
            return;
        }

        if (!category || !transactionDate ||
            !/^\d{4}-\d{2}-\d{2}$/.test(transactionDate)) {
            msg.textContent = "Please enter a valid category and date.";
            return;
        }

        const all = getTransactions();

        const transaction = {
            id: crypto.randomUUID(),
            description,
            amount,
            type,
            category,
            date: transactionDate
        };

        all.push(transaction);
        saveTransactions(all);

        form.reset();
        date.value = new Date().toISOString().slice(0, 10);

        msg.textContent =
            type === "income"
                ? "Income successfully saved!"
                : "Expense successfully saved!";

        render();
        onChange();
    });

    filter.addEventListener("change", render);

    render();
}