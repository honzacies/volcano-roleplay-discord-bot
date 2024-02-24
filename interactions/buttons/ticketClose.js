const { EmbedBuilder, ActionRowBuilder } = require("discord.js")
const { colors } = require("../../managers/valuesManager")
const { buttons, isClosed, closeTicket } = require("../../managers/ticketManager")

module.exports.run = (interaction) => {
    if(isClosed(interaction)) {
        let alreadyClosedEmbed = new EmbedBuilder()
            .setDescription(`Ticket je již uzavřen.`)
            .setColor(colors.red)
        interaction.reply({ embeds: [alreadyClosedEmbed], ephemeral: true })
        return
    }

    closeTicket(interaction)

    let closedEmbed = new EmbedBuilder()
        .setDescription(`Ticket byl uzavřen \`${interaction.user.username}\`.`)
        .setColor(colors.red)

    const row = new ActionRowBuilder()
        .addComponents(buttons.deleteButton())
        .addComponents(buttons.transcriptButton())

    interaction.reply({ embeds: [closedEmbed], components: [row] })
}