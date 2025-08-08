const express = require("express");
const app = express();

const PORT = 8080 || 3000

//middleware for use post and to get body data;
app.use(express.urlencoded({extended : true}))
app.use(express.json());

app.get("/register",(req,res)=>{
	let {username} = req.query;
	res.send(`${username}  welcome here` )
})

app.post("/register",(req,res)=>{
	let {username} = req.body;
	res.send(`${username}  welcome here` )

	// res.send("welcome to post");

})
app.listen(PORT , ()=>{
	console.log(`server listening on port ${PORT}`)
})