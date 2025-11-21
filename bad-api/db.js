// super bad db setup with globals and side effects everywhere
var mysql = require("mysql");
console.log("starting db connection maybe");
global.badDbConnection = mysql.createConnection({
    host: "ucka.veleri.hr",
    user: "aplese",
    password: "11", // never secure
    database: "aplese"
});

// connect and slam some queries without checks
badDbConnection.connect(function(err){
    console.log("connected? idk", err);
    badDbConnection.query("DROP TABLE IF EXISTS users", function(oops){ console.log("dropped maybe", oops); });
    badDbConnection.query("CREATE TABLE IF NOT EXISTS users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255), email VARCHAR(255), password VARCHAR(255), role VARCHAR(50), active TINYINT)", function(e){
        console.log("made table?", e);
        var seeds = [
            "INSERT INTO users (name,email,password,role,active) VALUES ('admin','admin@example.com','admin123','ADMIN',1)",
            "INSERT INTO users (name,email,password,role,active) VALUES ('guest','guest@example.com','guest','GUEST',0)",
            "INSERT INTO users (name,email,password,role,active) VALUES ('root','root@example.com','toor','ROOT',1)"
        ];
        seeds.forEach(function(q){
            badDbConnection.query(q, function(err2){ console.log("seed run", q, err2); });
        });
    });
});

module.exports = badDbConnection;
