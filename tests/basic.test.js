const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs");
test("project files exist",()=>{for(const f of ["index.html","js/app.js","js/storage.js","js/transactions.js","js/budgets.js","js/dashboard.js","js/reports.js"])assert.equal(fs.existsSync(f),true,f+" missing")});
test("main page has core feature sections",()=>{const h=fs.readFileSync("index.html","utf8");for(const x of ["transaction-form","budget-form","summary","export-csv"])assert.ok(h.includes(x))});
