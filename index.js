const Discord = require("discord.js")
const { loadEvents } = require("./managers/eventManager")

this.client = new Discord.Client({ intents: [Discord.IntentsBitField.Flags.Guilds, Discord.IntentsBitField.Flags.GuildMessages, Discord.IntentsBitField.Flags.MessageContent, Discord.IntentsBitField.Flags.GuildMembers, Discord.IntentsBitField.Flags.DirectMessages, Discord.IntentsBitField.Flags.GuildModeration]})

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

this.client.login("MTIwMTU4ODg5MDM2MDg4MTMwNg.GwdJuP.kto4fwU5W6dPm88Cr6stGvo-dXv7UtXWKT9T5U")