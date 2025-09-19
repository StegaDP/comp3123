var http = require("http");
var employees = require("./Employee");
console.log("Lab 03 -  NodeJs");


//Define Server Port
const port = process.env.PORT || 8081

//Create Web Server using CORE API
const server = http.createServer((req, res) => {
    if (req.method !== 'GET') {
        res.end(`{"error": "${http.STATUS_CODES[405]}"}`)
    } else {
        if (req.url === '/') {
            console.log("Accessing /");
            res.end(`<h1>Welcome to Lab Exercise 03</h1>`);
            return;
        }

        if (req.url === '/employee') {
            console.log("Accessing /employee");
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(employees.employees));
            return;
        }

        if (req.url === '/employee/names') {
            console.log("Accessing /employee/names");
            let names = employees.employees.map(employee => `${employee.firstName} ${employee.lastName}`).sort((a, b) => a.localeCompare(b));
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(names));
            return;
        }

        if (req.url === '/employee/totalsalary') {
            console.log("Accessing /employee/totalsalary");
            let totalSalary = employees.employees.reduce((acc, obj)=> acc + obj.Salary, 0);
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ "total_salary" : totalSalary }));
            return;
    }
    res.end(`{"error": "${http.STATUS_CODES[404]}"}`)
    }
})

server.listen(port, () => {
    console.log(`Server listening on port ${port}`);
})