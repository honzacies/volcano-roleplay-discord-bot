const { Collection, REST, Routes } = require("discord.js")
const { client } = require("..")
const { readdirSync } = require("fs")

const commandList = new Collection()
const commandsArray = []

module.exports.loadCommands = () => {
    const commands = readdirSync("./commands/")
    const rest = new REST({ version: 10 }).setToken(client.token)

    for (const command of commands) {
        const file = require("../commands/" + command)
        commandList.set(file.data.name, file)
        commandsArray.push(file.data.toJSON())
        console.log(`[Command] Načten command - ${command}`)
    }

    client.guilds.cache.forEach(async guild => {
        await rest.put(Routes.applicationGuildCommands(client.user.id, guild.id), { body: commandsArray })
    })
}

module.exports.getCommand = (name) => {
    if(!name) return undefined

    return commandList.get(name)
}