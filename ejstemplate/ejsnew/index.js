const express = require("express");
const app = express();
const path = require("path");
const PORT = 8080 || 3000

app.use(express.static("public"));
app.use(express.static(path.join(__dirname , "/public")))
app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname, "/views"))


// app.get("/",(req,res)=>{
// 	res.send("hello")
// 	// res.render("home.ejs")
// })

// app.get("/",(req,res)=>{
// 	let value = Math.floor(Math.random()*6)+1;
// 	res.render("home.ejs" , {value : value});
// })

// app.get("/ig/:username",(req,res)=>{
// 	let followers = ["a" , "b" , "c"];
// 	let {username} = req.params;
// 	res.render("home.ejs" , {username , followers});
// })


app.get("/",(req,res)=>{
	res.send("hello insta page");
})

app.get("/ig/:username",(req,res)=>{
	let data = require("./data.json")
	let {username} = req.params;
	let dataofuser = data[username];
	res.render("instagram.ejs" , {dataofuser});
})


app.listen(PORT , ()=>{
	console.log(`server running on port ${PORT}`)
})





// <!-- <p><%= username %></p> -->
// 	<!-- <p><%= value %></p>
// 	<% if(value == 6) { %>
// 	<h1>roll dice again</h1>
// 	<% } %>  -->



// <!-- <p><%= JSON.stringify(data) %></p> -->