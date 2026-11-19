export default class Character {
    constructor(name, location, charClass) {
        this.name = name;
        this.location = location;
        this.charClass = charClass;
        this.attack = 1;
        this.attackXp = 0;
        this.defense = 1;
        this.defenseXp = 0;
        this.health = 10;
        this.healthXp = 0;
        this.strength = 1;
        this.strengthXp = 0;
        this.ranged = 1;
        this.rangedXp = 0;
        this.magic = 1;
        this.magicXp = 0;

        if (charClass == "melee") {
            this.strength += 4;
        } else if (charClass == "ranged") {
            this.ranged += 4;
        } else {
            this.magic += 4;
        }
    }
}