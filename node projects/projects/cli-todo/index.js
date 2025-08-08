console.log("hello");

import readline from "readline";

const rl = readline.createInterface({
	input: process.stdin,
	output: process.stdout
});

const todos = [];

const showMenu = () => {
	console.log("\n===== TODO MENU =====");
	console.log("1 : Add a task");
	console.log("2 : View tasks");
	console.log("3 : Update a task");
	console.log("4 : Delete a task");
	console.log("5 : Exit");
	rl.question("Choose an option: ", handleInput);
};

const isValidIndex = (index) => {
	return index >= 0 && index < todos.length;
};

const handleInput = (option) => {
	option = option.trim();

	if (option === "1") {
		rl.question("Enter the task: ", (task) => {
			todos.push(task);
			console.log("Task added:", task);
			showMenu();
		});

	} else if (option === "2") {
		console.log("Your todo list:");
		todos.forEach((task, index) => {
			console.log(`${index + 1}. ${task}`);
		});
		showMenu();

	} else if (option === "3") {
		console.log("Your todo list:");
		todos.forEach((task, index) => {
			console.log(`${index + 1}. ${task}`);
		});
		rl.question("Enter the number of the task to update: ", (num) => {
			const index = parseInt(num) - 1;
			if (isValidIndex(index)) {
				rl.question("Enter the updated task: ", (newTask) => {
					todos[index] = newTask;
					console.log("Task updated.");
					showMenu();
				});
			} else {
				console.log("Invalid task number.");
				showMenu();
			}
		});

	} else if (option === "4") {
		console.log("Your todo list:");
		todos.forEach((task, index) => {
			console.log(`${index + 1}. ${task}`);
		});
		rl.question("Enter the number of the task to delete: ", (num) => {
			const index = parseInt(num) - 1;
			if (isValidIndex(index)) {
				const removed = todos.splice(index, 1);
				console.log(`Task "${removed[0]}" deleted.`);
			} else {
				console.log("Invalid task number.");
			}
			showMenu();
		});

	} else if (option === "5") {
		console.log("Goodbye!");
		rl.close();

	} else {
		console.log("Invalid option.");
		showMenu();
	}
};

// showMenu();
