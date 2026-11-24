class Character {
    #name;
    #location;
    #charClass;
    #skills;

    constructor(name, location, charClass) {
        this.#name = name;
        this.#location = location;
        this.#charClass = charClass;
        this.#skills = {
            attack : 1,
            attackXp : 0,
            defense : 1,
            defenseXp : 0,
            health : 10,
            healthXp : 0,
            strength : 1,
            strengthXp : 0,
            ranged : 1,
            rangedXp : 0,
            magic : 1,
            magicXp : 0
        }

        if (charClass == "melee") {
            this.#skills.strength += 4;
        } else if (charClass == "ranged") {
            this.#skills.ranged += 4;
        } else {
            this.#skills.magic += 4;
        }
    }

    //getter for name

    //getter for location

    //getter for charClass

    //getter for skills

    //setter for location(boilerplater for now)

    //setter for skills(logic for leveling up)
}