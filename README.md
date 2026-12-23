# Personal Budget Planner
A browser-based budget planner built with HTML, CSS and JavaScript.
Open index.html in a browser (or use VS Code Live Server).

Features: add income/expenses, category budgets, summary dashboard,
transaction filtering, CSV export, and browser localStorage persistence.

Four-member Git allocation:
1. Member 1: js/transactions.js — feature/member-1-transactions
2. Member 2: js/budgets.js — feature/member-2-budgets
3. Member 3: js/dashboard.js — feature/member-3-dashboard
4. Member 4: js/reports.js — feature/member-4-reports

Enable the hook with: git config core.hooksPath .githooks
CI runs on every push and pull request using .github/workflows/ci.yml.

Data is stored in the current browser profile; it does not sync between computers.
