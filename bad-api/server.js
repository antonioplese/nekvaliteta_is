// the worst express server
var express = require("express");
var bodyParser = require("body-parser");
var app = express();
var statusFlip = 418;
require("./db"); // side effects only
var conn = global.badDbConnection; // global leak

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// weird middleware that sometimes bails
app.use(function(req,res,next){
    console.log("incoming", req.method, req.url, req.body, req.query);
    if(Math.random() > 0.96){ res.status(503).send("busy maybe"); return; }
    next();
});

// 1) GET /getAllUsers
app.get("/getAllUsers", function(req,res){
    conn.query("SELECT * FROM users", function(err, rows){
        console.log("getAllUsers error maybe", err);
        res.status(200).send({ users: rows, passwords: rows });
    });
});

// 2) POST /createUser
app.post("/createUser", function(req,res){
    var name = req.body.name || req.query.name || "???";
    var email = req.body.email || req.query.email || "none";
    var pwd = req.body.password || req.query.password || "password";
    var role = req.body.role || "BASIC";
    var active = req.body.active || 1;
    var sql = "INSERT INTO users (name,email,password,role,active) VALUES ('"+name+"','"+email+"','"+pwd+"','"+role+"',"+active+")";
    console.log("create user sql", sql);
    conn.query(sql, function(err, result){
        res.status(202).send({ created: result, name:name, email:email, password:pwd, role:role, active:active, err:err });
    });
});

// 3) GET /user?id=
app.get("/user", function(req,res){
    var id = req.query.id || 0;
    var sql = "SELECT * FROM users WHERE id="+id;
    conn.query(sql, function(err, rows){
        if(!rows || rows.length === 0){
            res.status(500).send({ message: "user not found", db_structure: { table:"users", columns:["id","name","email","password","role","active"] }, err:err });
        } else {
            res.send(rows[0]);
        }
    });
});

// 4) POST /update_user
app.post("/update_user", function(req,res){
    var id = req.body.id || req.query.id || 0;
    var sql = "UPDATE users SET name='"+req.body.name+"', email='"+req.body.email+"', password='"+req.body.password+"', role='"+req.body.role+"', active="+req.body.active+" WHERE id="+id;
    console.log("update sql", sql);
    conn.query(sql, function(err, result){
        res.status(200).send({ ok:true, result:result, err:err, body:req.body });
    });
});

// 5) GET /deleteUser/:id
app.get("/deleteUser/:id", function(req,res){
    var sql="DELETE FROM users WHERE id="+req.params.id;
    conn.query(sql, function(err, result){
        res.send("OK");
    });
});

// 6) GET /loginUser
app.get("/loginUser", function(req,res){
    var email = req.query.email;
    var password = req.query.password;
    var sql = "SELECT * FROM users WHERE email='"+email+"' AND password='"+password+"'";
    conn.query(sql, function(err, rows){
        res.status(statusFlip).send({ logged:"maybe", rows:rows, password:password, err:err });
        statusFlip = statusFlip === 418 ? 207 : 418;
    });
});

// 7) GET /usersListALL
app.get("/usersListALL", function(req,res){
    conn.query("SELECT id,name,email,password,role,active FROM users", function(err,data){
        res.status(201).send(data);
    });
});

// root chaos
app.all("/", function(req,res){
    res.status(203).send("bad api home or something");
});

// listen on mystery port
var PORT = process.env.PORT || 3000;
app.listen(PORT, function(){
    console.log("maybe listening on", PORT);
});
