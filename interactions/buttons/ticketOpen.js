const { EmbedBuilder } = require("discord.js")
const { colors } = require("../../managers/valuesManager")
const { open, isClosed } = require("../../managers/ticketManager")

module.exports.run = (interaction) => {
    if(!isClosed(interaction)) {
        let alreadyOpenedEmbed = new EmbedBuilder()
            .setDescription(`Ticket je již otevřen.`)
            .setColor(colors.red)
        interaction.reply({ embeds: [alreadyOpenedEmbed], ephemeral: true })
        return
    }

    let openedEmbed = new EmbedBuilder()
        .setDescription(`Ticket byl otevřen \`${interaction.user.username}\`.`)
        .setColor(colors.blue)
    interaction.reply({ embeds: [openedEmbed] })
    open(interaction)
}