const {SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const simpl = require("simpl.db");

module.exports.data = new SlashCommandBuilder()
    .setName("config")
    .setDescription("Spravuje celou kategorii Config. (Pouze pro vývojaře @fightfordream)")
    .setDMPermission(false)
    .addSubcommand(command => (
        command
            .setName("set")
            .setDescription("Změní danou hodnotu.")
            .addStringOption(option => (
                option
                    .setName("name")
                    .setDescription(`Název hodnoty.`)
                    .setRequired(true)
            ))
            .addStringOption(option => (
                option
                    .setName("value")
                    .setDescription(`Hodnota.`)
                    .setRequired(true)
            ))
            .addStringOption(option => (
                option
                    .setName("file")
                    .setDescription(`Soubor, do kterého hodnota bude zapsána.`)
                    .setRequired(true)
            ))
    ))
    .addSubcommand(command => (
        command
            .setName("delete")
            .setDescription("Odstraní danou hodnotu.")
            .addStringOption(option => (
                option
                    .setName("name")
                    .setDescription(`Název hodnoty.`)
                    .setRequired(true)
            ))
    ))

module.exports.other = {
    devOnly: true,
    mustBeTrusted: false
}

module.exports.run = (interaction) => {
    const command = interaction.options.getSubcommand()
    if(command === "set") {
        const name = interaction.options.getString("name")
        const value = interaction.options.getString("value")
        const file = interaction.options.getString("file")

        const Config = new simpl({ dataFile: "./Database/server/" + file })
        Config.set(name, value)
        interaction.reply({ content: "Hodnota byla změněna.", ephemeral: true })
    }
    if(command === "delete") {
        const name = interaction.options.getString("name")
        const file = interaction.options.getString("file")

        const Config = new simpl({ dataFile: "./Database/server/" + file })
        Config.delete(name)
        interaction.reply({ content: "Hodnota byla odstraněna.", ephemeral: true })
    }
}