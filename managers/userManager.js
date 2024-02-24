const simpl = require("simpl.db")

module.exports = {
    userExists: (user) => {
        const db = new simpl.Database({ dataFile: "./database/users/" + user.id + ".json" })
        return db.get("id") !== undefined
    },
    createUser: (user) => {
        console.log(`[UserManager] Vytvořen profil - ${user.id}`)
        const db = new simpl.Database({ dataFile: "./database/users/" + user.id + ".json" })

        const botBlacklist = { valid: false, reason: "", by: "", since: "" }
        const blacklist = { valid: false, reason: "", by: "", since: "" }
        const ticketBlacklist = { valid: false, reason: "", by: "", since: "" }

        db.set("id", user.id)
        db.set("botBlacklist", botBlacklist)
        db.set("blacklist", blacklist)
        db.set("ticketBlacklisted", ticketBlacklist)
    },
    getUser: (user) => {
        const db = new simpl.Database({ dataFile: "./database/users/" + user.id + ".json" })
        return db;
    },
    userBotBlacklisted: (user) => {
        const db = new simpl.Database({ dataFile: "./database/users/" + user.id + ".json" })
        return db.get("botBlacklist").valid;
    },
    userBlacklisted: (user) => {
        const db = new simpl.Database({ dataFile: "./database/users/" + user.id + ".json" })
        return db.get("blacklist").valid;
    },
    botBlacklistUser: (interaction, duvod, user) => {
        const botBlacklist = { valid: true, reason: duvod, by: interaction.user.id, since: moment().format("DD/MM/YYYY HH:mm:ss") }

        this.getUser(user).set("botBlacklist", botBlacklist)
    },
    botWhitelistUser: (user) => {
        const botBlacklist = { valid: false, reason: "", by: "", since: "" }

        this.getUser(user).set("botBlacklist", botBlacklist)
    },
    getBlacklistInfo: (user) => {
        const botBlacklist = this.getUser(user).get("botBlacklist")

        return {
            reason: botBlacklist.reason,
            by: botBlacklist.by,
            since: botBlacklist.since
        }
    }
}