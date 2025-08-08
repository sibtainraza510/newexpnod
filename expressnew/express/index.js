require("dotenv").config();
const express = require("express");
const app = express();

// let PORT = 8080 || 3000
let PORT = process.env.PORT; 

// app.use("/" , (req,res)=>{
// 	// console.log("response added");
// 	res.send("response ");
// })

//use get for routing
// app.get("/" , (req,res)=>{
// 	// console.log("response added");
// 	// res.send("response sended");
// 	let obj = {
// 		apple : "green",
// 		orange : "orange"
// 	}
// 	res.send(obj);
// })

// app.get("/route",(req,res)=>{

// 	res.send("<h1>new path</h1>")
// })

// app.post("/route2",(req,res)=>{
// 	// req.send("sended");
// 	res.send("hello")
// })

// app.get("/:username/:id",(req,res)=>{
// 	let {username , id} = req.params;
// 	res.send(`${username} and its id is ${id}`)
// })

app.get("/query",(req,res)=>{
	// console.log(req.query);
	let {q} = req.query;
	res.send(`${q}`)

})

app.listen(PORT , ()=>{
	console.log(`listening on port ${PORT}`)
})