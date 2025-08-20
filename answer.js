// Part 1
const adventurer = {
	name: "Robin",
	health: 10,
	inventory: ["sword", "potion", "artifact"]
};

function listAllInventory() {
	const inv = adventurer.inventory;
	for (let i of inv) {
		console.log(i);
	}
}
listAllInventory();
