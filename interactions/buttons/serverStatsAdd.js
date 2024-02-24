const { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require("discord.js")

module.exports.run = async (interaction) => {
    const modal = new ModalBuilder()
        .setCustomId("addButtonModal")
        .setTitle("Přídání Tlačítka")
    
    const name = new TextInputBuilder()
        .setCustomId("addButtonName")
        .setLabel("Značka Tlačítka")
        .setPlaceholder("Značka, neboli nadpis tlačítka, bude se zobrazovat jako text uvnitř tlačítka.")
        .setStyle(TextInputStyle.Short)
    
    const link = new TextInputBuilder()
        .setCustomId("addButtonLink")
        .setLabel("Odkaz v tlačítku")
        .setPlaceholder("Kde má být uživatel přesměrován v moment, kdy na tlačítko klikne.")
        .setStyle(TextInputStyle.Paragraph)

    const nameRow = new ActionRowBuilder().addComponents(name)
    const linkRow = new ActionRowBuilder().addComponents(link)

    modal.addComponents(nameRow, linkRow)

    await interaction.showModal(modal)
}