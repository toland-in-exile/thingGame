//imports
import Character from './charClass';


//dev objects
let devChar = new Character("Siziguwu", "Lumbridge", "melee");


//constants
const attackLvl = document.getElementById("attackLevel");
const defLvl = document.getElementById("defenseLevel");
const healthLvl = document.getElementById("healthLevel");
const strengthLvl = document.getElementById("strengthLevel");
const rangedLvl = document.getElementById("rangedLevel");
const magicLvl = document.getElementById("magicLevel");



//variables
let playerChar = devChar; //to be changed later when load function is implemented
attackLvl.innerHTML = playerChar.attack;
defLvl.innerHTML = playerChar.defense;
healthLvl.innerHTML = playerChar.health;
strengthLvl.innerHTML = playerChar.strength;
rangedLvl.innerHTML = playerChar.ranged;
magicLvl.innerHTML = playerChar.magic;


//functions



//loop