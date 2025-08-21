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
console.log("ORIGINAL PART 1") // TODO: remove
console.log(adventurer.companion)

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
		static MAX_HEALTH = 100 //PART 4

		//TODO: figure out if this should be in constructor or not (answered in pt.3?)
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
function declareRobin() {
	const robin = new Character("Robin");
	robin.inventory = ["sword", "potion", "artifact"];
	robin.companion = new Character("Leo");
	robin.companion.type = "Cat";
	robin.companion.companion = new Character("Frank");
	robin.companion.companion.type = "Flea";
	robin.companion.companion.inventory = ["small hat", "sunglasses"];
	return robin;
}
//declareRobin().roll() //TEST FUNCTION




// Part 3
class Adventurer extends Character {
	constructor (name, role, companion = null) {
		super(name);
		// Adventurers have specialized roles.
		this.role = role;
		// Every adventurer starts with a bed and 50 gold coins.
		this.inventory.push("bedroll", "50 gold coins"); //TODO: figure if req. to keep
		this.companion = companion;
		static ROLES = ["Fighter", "Healer", "Wizard"];

		if (ROLES.includes(role)) role = null; //TODO: figure out what to do with it

		this.roll = function(mod = 0) {
			return Math.floor(Math.random() * 20) + 1 + mod;
		}
	}

	// Adventurers have the ability to scout ahead of them.
	scout () {
		console.log(`${this.name} is scouting ahead...`);
		super.roll();
	}
	
	setInventory(inventory) {
		this.inventory = inventory
	}

	duel(Adventurer) {
		while (this.health < 51 || Adventurer.health < 51) {
			let playerRoll = this.roll();
			console.log("Player's roll: " + playerRoll);
			let enemyRoll = Adventurer.roll();
			console.log("Enemy's roll: " + enemyRoll);
	
			if (playerRoll > enemyRoll) {
				console.log("Player wins this round!");
				Adventurer.health -= 1;
			} else {
				console.log("Enemy wins this round!");
				this.health -= 1;
			}
	
			console.log("Current health");
			console.log("Player's: " + player.health)
			console.log("Enemy's: " + Adventurer.health)
		}

		if (this.health > 50 && Adventurer.health > 50) {
			console.log("draw");
		} else if ( this.health > 50 ) {
			console.log("Plater wins!")
		} else if ( Adventurer.health > 50) {
			console.log("Enemy wins!")
		} else {
			//TODO tomorrow: figure out if this is a real case (prob not)
			console.log("ERROR: NOT MEANT TO BE HERE")
		}
	}
}
//TODO: figure out how you answer the question
// 	>What else should an adventurer be able to do? 
// 	>What other properties should they have?'


//TODO: figure out what methods they could possible be talking about with companion class
//TODO: figure if the companion class is suppose to take a class as a paramater
//		(using their companion piece in it)
//
//

class Companion extends Character {
	constructor(name, type, inventory = [], companion = null) {
		super(name);
		this.type = type;
		this.companion = companion;
	}
}
const companionFlea = new Companion("Frank", "Flea")
const companionCat = new Companion("Leo", "Cat", ["small hat", "sunglasses"], companionFlea)

console.log("PART 3 SPIN OF IT")
//console.log(companionFlea)
console.log(companionCat)

//TODO: figure out if you are trying to match previous prints, or just whatev?
//		Example: can companion=null be a field, or should it just not exist, like
//				 for the flea class?
const adventurerRobin = new Adventurer("Robin", "adventurer", companionCat)
console.log(adventurerRobin )



// PART 5
class AdventurerFactory {
	constructor (role) {
		this.role = role;
		this.adventurers = [];
	}
	generate (name) {
		const newAdventurer = new Adventurer(name, this.role);
		this.adventurers.push(newAdventurer);
	}
	findByIndex (index) {
		return this.adventurers[index];
	}
	findByName (name) {
		return this.adventurers.find((a) => a.name === name);
	}
}
const healers = new AdventurerFactory("Healer");
const robin = healers.generate("Robin");


