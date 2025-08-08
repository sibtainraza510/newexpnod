const express = require("express");
const app = express();
const PORT = 8080 || 3000
const path = require("path")
const {v4 : uuidv4} = require("uuid");
const methodOverride = require("method-override");
app.use(methodOverride("_method"));


app.use(express.urlencoded({extended : true}))
app.use(express.static(path.join(__dirname , "public")));

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"))

let posts = [
	{
		// id : "1a",
		id : uuidv4(),
		name : "raza",
		content : "software engineer"
	},
	{
		id : uuidv4(),
		name : "mohd",
		content : "software developer"
	}
]
app.get("/posts",(req,res)=>{
	
	res.render("home.ejs" , {posts});
})

app.get("/posts/new",(req,res)=>{
	
	res.render("form.ejs" )
})

app.post("/posts",(req,res)=>{
	let{ name , content} = req.body;
	let id = uuidv4();
	posts.push({id, name , content});
	// res.send("added")
	res.redirect("/posts");
})

app.get("/posts/:id",(req,res)=>{
	let {id} = req.params;
	console.log(id);
	let post = posts.find((p)=>{
		return	p.id == id;
	})
	res.render("retrieve.ejs" , {post});

})

app.patch("/posts/:id",(req,res)=>{
	let {id} = req.params;
	let newcontent = req.body.content;
	
	console.log(id , newcontent);
	let post = posts.find((p)=>{
		return	p.id == id;
	})
	post.content = newcontent;
	// res.render("retrieve.ejs" , {post});
	res.redirect("/posts");

})

app.get("/posts/:id/edit",(req,res)=>{
	let {id} = req.params;
	let post = posts.find((p)=>{
		return p.id == id;
	})
	res.render("edit.ejs" , {post});

})

app.delete("/posts/:id",(req,res)=>{
		let {id} = req.params;
		 posts = posts.filter((p)=>{
		return p.id != id;
	})
	res.redirect("/posts");

})

app.listen(PORT , (req,res)=>{
	console.log(`server running on port ${PORT}`);
})