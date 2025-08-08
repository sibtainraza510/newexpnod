import https from "https";
import chalk from "chalk";
import { response } from "express";

const getjoke = () =>{
	const url = "https://official-joke-api.appspot.com/random_joke";
	https.get(url , (response)=>{
		let data = "";
		response.on("data" , (chunk)=>{
			data = data+chunk;
		})
	

	response.on("end" , ()=>{
		try{

		
		const joke = JSON.parse(data);
		console.log(data);
		console.log(`${joke.type}`);
		console.log(`${joke.setup}`);
		console.log(`${joke.punchline}`);
		}
		catch(err){
			console.log(err);
		}
	})

	response.on("error" , (err)=>{
		console.log(`${err.message}`);

	})
	})
}


getjoke();