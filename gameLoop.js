//imports


//dev objects
let devChar = new Character("Siziguwu", "Lumbridge", "melee");


//constants
const charName = document.getElementById("charName")
const charLocation = document.getElementById("charLocation")
const attackLvl = document.getElementById("attackLevel");
const defLvl = document.getElementById("defenseLevel");
const healthLvl = document.getElementById("healthLevel");
const strengthLvl = document.getElementById("strengthLevel");
const rangedLvl = document.getElementById("rangedLevel");
const magicLvl = document.getElementById("magicLevel");


//variables
let playerChar = devChar; //to be changed later when load function is implemented


//functions
function updateCharSheet () {
    charName.innerHTML = playerChar.name;
    charLocation.innerHTML = playerChar.location;
    attackLvl.innerHTML = playerChar.attack;
    defLvl.innerHTML = playerChar.defense;
    healthLvl.innerHTML = playerChar.health;
    strengthLvl.innerHTML = playerChar.strength;
    rangedLvl.innerHTML = playerChar.ranged;
    magicLvl.innerHTML = playerChar.magic;
}


//loop
updateCharSheet();