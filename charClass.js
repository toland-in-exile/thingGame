class Character {
    #name;
    #location;
    #charType;
    #skills;
    #commChannel;

    constructor(name, location, charType, commChannel) {
        this.#name = name;
        this.#location = location;
        this.#charType = charType;
        this.#commChannel = commChannel;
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

        if (charType == "melee") {
            this.#skills.strength += 4;
        } else if (charType == "ranged") {
            this.#skills.ranged += 4;
        } else {
            this.#skills.magic += 4;
        }
    }

    getName() {
        return this.#name;
    }

    getLocation() {
        return this.#location;
    }

    getCharType() {
        return this.#charType;
    }

    getSkills() {
        return {...this.#skills};
    }

    setLocation(location) {
        console.log("Debug text, location input as: " + location);
    }

    setXp(skill, xP) {
        const skillExpKey = skill + "Xp";
        if (this.#skills[skill] < 99) {
            if (xP > (((this.#skills[skill] * 10) + ((this.#skills[skill] * 10) / .1)) - this.#skills[skillExpKey])) {
                this.#skills[skill] += 1;
                this.pushNotification(skill + " leveled up!");
            }
            this.#skills[skillExpKey] += xP;
        }
    }

    pushNotification(toOutput) {
        this.#commChannel.textContent = toOutput;
        setTimeout(() => this.#commChannel.textContent = "", 5000);
    }
}