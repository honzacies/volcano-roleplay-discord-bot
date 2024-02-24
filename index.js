const Discord = require("discord.js")
const { loadEvents } = require("./managers/eventManager")

this.client = new Discord.Client({ intents: [Discord.IntentsBitField.Flags.Guilds, Discord.IntentsBitField.Flags.GuildMessages, Discord.IntentsBitField.Flags.MessageContent, Discord.IntentsBitField.Flags.GuildMembers, Discord.IntentsBitField.Flags.DirectMessages]})

console.log(" ██▒   █▓ ▒█████   ██▓     ▄████▄   ▄▄▄       ███▄    █  ▒█████  ")
console.log("▓██░   █▒▒██▒  ██▒▓██▒    ▒██▀ ▀█  ▒████▄     ██ ▀█   █ ▒██▒  ██▒")
console.log(" ▓██  █▒░▒██░  ██▒▒██░    ▒▓█    ▄ ▒██  ▀█▄  ▓██  ▀█ ██▒▒██░  ██▒")
console.log("  ▒██ █░░▒██   ██░▒██░    ▒▓▓▄ ▄██▒░██▄▄▄▄██ ▓██▒  ▐▌██▒▒██   ██░")
console.log("   ▒▀█░  ░ ████▓▒░░██████▒▒ ▓███▀ ░ ▓█   ▓██▒▒██░   ▓██░░ ████▓▒░")
console.log("   ░ ▐░  ░ ▒░▒░▒░ ░ ▒░▓  ░░ ░▒ ▒  ░ ▒▒   ▓▒█░░ ▒░   ▒ ▒ ░ ▒░▒░▒░ ")
console.log("   ░ ░░    ░ ▒ ▒░ ░ ░ ▒  ░  ░  ▒     ▒   ▒▒ ░░ ░░   ░ ▒░  ░ ▒ ▒░ ")
console.log("     ░░  ░ ░ ░ ▒    ░ ░   ░          ░   ▒      ░   ░ ░ ░ ░ ░ ▒  ")
console.log("      ░      ░ ░      ░  ░░ ░            ░  ░         ░     ░ ░  ")
console.log("     ░                    ░                                      ")
console.log("")

console.log(`[Volcano] Načítám eventy...`)
loadEvents()
console.log(`[Volcano] Eventy načteny, přihlašování...`)

this.client.login("MTIwMTU4ODg5MDM2MDg4MTMwNg.GHYkDD.MPmZhvIW4G2NbxFVNNF5TdbhC_gyaLlWcnQvSQ")