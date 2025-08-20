// Part 1
const adventurer = {
	name: "Robin",
	health: 10,
	inventory: ["sword", "potion", "artifact"],
	companion: {
		name: "Leo",
		type: "Cat"
		/*
		companion {
			name: "Frank",
			type: "Flea",
			inventory: ["small hat", "sunglasses"]
		}
		*/
	},
	roll (mod = 0) {
		const result = Math.floor(Math.random() * 20) + 1 + mod;
		console.log(`${this.name} rolled a ${result}.`);
	}
};

function listAllInventory() {
	const inv = adventurer.inventory;
	for (let i of inv) {
		console.log(i);
	}
}
//listAllInventory();

const companion = {
	name: "Frank",
	type: "Flea",
	inventory: ["small hat", "sunglasses"]
}
//console.log(adventurer.companion)
//adventurer.companion["companion"] = companion 
//console.log(adventurer.companion)

/*
for (let i = 0; i < 4; i++) {
	adventurer.roll()
}
*/



// Part 2
class Character {
	constructor (name) {
		this.name = name;
		this.health = 100;
		this.inventory = [];

		//TODO: figure out if this should be in constructor or not
		//TODO: note difference in putting the function in here vs. outside
		this.roll = function(mod = 0) {
			const result = Math.floor(Math.random() * 20) + 1 + mod;
			console.log(`${this.name} rolled a ${result}.`);
		}
	}

	/*
	roll (mod = 0) {
		const result = Math.floor(Math.random() * 20) + 1 + mod;
		console.log(`${this.name} rolled a ${result}.`);
	}
	*/
}
const robin = new Character("Robin");
robin.inventory = ["sword", "potion", "artifact"];
robin.companion = new Character("Leo");
robin.companion.type = "Cat";
robin.companion.companion = new Character("Frank");
robin.companion.companion.type = "Flea";
robin.companion.companion.inventory = ["small hat", "sunglasses"];

robin.roll() //TEST FUNCTION
