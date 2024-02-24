const { ButtonBuilder } = require("@discordjs/builders")
const { EmbedBuilder, ButtonStyle, ActionRowBuilder } = require("discord.js")
const { welcomerConfigFile } = require("../../managers/configManager")

module.exports.run = (interaction) => {
    const name = interaction.fields.getTextInputValue("addButtonName")
    const link = interaction.fields.getTextInputValue("addButtonLink")

    const components = new ActionRowBuilder()

    const buttonsArray = []

    welcomerConfigFile.get("buttons").forEach(button => {
        buttonsArray.push({ buttonName: button.buttonName, buttonLink: button.buttonLink })
    })

    buttonsArray.push({ buttonName: name, buttonLink: link })
    welcomerConfigFile.set("buttons", buttonsArray)
    buttonsArray.forEach(button => {
        const customButton = new ButtonBuilder()
            .setLabel(button.buttonName)
            .setURL(button.buttonLink)
            .setStyle(ButtonStyle.Link)
        
        components.addComponents(customButton)
    })

    const addButton = new ButtonBuilder()
        .setCustomId("welcomerAddButton")
        .setEmoji("➕")
        .setLabel("Přidat Tlačítko")
        .setStyle(ButtonStyle.Primary)
    const approveButton = new ButtonBuilder()
        .setCustomId("welcomerApprove")
        .setEmoji("💾")
        .setLabel("Uložit")
        .setStyle(ButtonStyle.Success)

    components.addComponents(addButton, approveButton)

    let embed = new EmbedBuilder()
        .setTitle("Náhled")
        .setDescription(welcomerConfigFile.get("messageContent"))
        .setColor(welcomerConfigFile.get("color"))
    
    interaction.guild.channels.cache.get(welcomerConfigFile.get("channelStartId")).send({ embeds: [embed], components: [components] })
}