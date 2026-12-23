# Team instructions — four members

## Repository owner (first student)
1. Create a GitHub repository named `personal-budget-planner`.
2. Extract this ZIP and open the project folder in VS Code.
3. Run:
   `git init`
   `git add .`
   `git commit -m "Initial Personal Budget Planner project"`
   `git branch -M main`
   `git remote add origin https://github.com/YOUR-USERNAME/personal-budget-planner.git`
   `git push -u origin main`
4. Replace YOUR-USERNAME. Add the other three students under Settings → Collaborators.
5. Run `git config core.hooksPath .githooks`.

## Member 1 — transactions
Clone the repository, then run:
`git switch -c feature/member-1-transactions`
Edit only `js/transactions.js`, test adding income and expenses, then:
`git add js/transactions.js`
`git commit -m "Add transaction entry and validation"`
`git push -u origin feature/member-1-transactions`
Create a Pull Request into main. Ask another member to review. Address comments, push updates, then wait for approval and merge.

## Member 2 — budgets
Clone the repository. Run `git switch -c feature/member-2-budgets`.
Edit `js/budgets.js`; test category limits and progress bars.
Run `git add js/budgets.js`, `git commit -m "Add category budget limits"`,
`git push -u origin feature/member-2-budgets`.
Open a PR into main, request review, address comments, then merge after approval.

## Member 3 — dashboard
Clone the repository. Run `git switch -c feature/member-3-dashboard`.
Edit `js/dashboard.js`; test that balance equals income minus expenses.
Run `git add js/dashboard.js`, `git commit -m "Add dashboard summary cards"`,
`git push -u origin feature/member-3-dashboard`.
Open a PR into main, request review, address comments, then merge after approval.

## Member 4 — reports
Clone the repository. Run `git switch -c feature/member-4-reports`.
Edit `js/reports.js`; test CSV export.
Run `git add js/reports.js`, `git commit -m "Add transaction CSV report"`,
`git push -u origin feature/member-4-reports`.
Open a PR into main, request review, address comments, then merge after approval.

## Every member
Enable the hook: `git config core.hooksPath .githooks`.
Before work, update main: `git switch main`, `git pull origin main`,
then switch back to your feature branch and run `git merge main`.
Resolve any conflict markers in VS Code, then add and commit the resolved file.
Show CI runs under the GitHub Actions tab. The pre-commit hook checks staged whitespace and JS syntax.
