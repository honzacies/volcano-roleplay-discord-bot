const { client } = require("..")
const { userExists, createUser } = require("../managers/userManager")

module.exports.loadEvent = () => {
    client.on("ready", () => {
        console.log(`[Client] Přihlášen jako ${client.user.tag} [${client.user.id}]`)
        console.log(`[Client] Status nastaven`)
        client.user.setActivity("Volcano Roleplay")
        console.log(`[Client] Načítám příkazy...`)

        const { loadCommands } = require("../managers/commandManager")
        loadCommands()

        const guild = client.guilds.cache.get("1201460273060532294")
        guild.members.fetch().then(members => {
            console.log(`[UserManager] Kontroluji profily členů...`)
            members.forEach(member => {
                console.log(`[UserManager] Kontroluji profil: ${member.user.id}`)
                if(!userExists(member.user)) {
                    console.log(`[UserManager] Profil pro ${member.user.id} neexistuje, vytvářím nový...`)
                    createUser(member.user)
                }
            })
            console.log(`[UserManager] Kontrola dokončena!`)
        })
    })
}