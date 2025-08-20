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
adventurer.companion["companion"] = companion 
console.log(adventurer.companion)

/*
for (let i = 0; i < 4; i++) {
	adventurer.roll()
}
*/
