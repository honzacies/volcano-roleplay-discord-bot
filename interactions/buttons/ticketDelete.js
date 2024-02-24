const { EmbedBuilder } = require("discord.js")
const { colors } = require("../../managers/valuesManager")
const { isManager, deleteTicket } = require("../../managers/ticketManager")
const { ticketLogChannel } = require("../../managers/logsManager")

module.exports.run = (interaction) => {
    if (isManager(interaction)) {
        let embed = new EmbedBuilder()
            .setDescription("Ticket bude během 5s smazán.")
            .setColor(colors.red)
        interaction.reply({ embeds: [embed] }).then(() => {
            let embed = new EmbedBuilder()
                .setTitle("Ticket - Smazání")
                .setDescription([
                    `**Zodpovědný člověk:** \`@${interaction.user.username} [${interaction.user.id}]\``,
                    `**Ticket:** \`${interaction.channel.name}\``,
                ].join("\n"))
                .setColor(colors.red)
            ticketLogChannel(interaction).send({ embeds: [embed] })
            deleteTicket(interaction)
        })
    } else {
        let embed = new EmbedBuilder()
            .setDescription("Nemáš oprávnění mazat tickety.")
            .setColor(colors.red)
        interaction.reply({ embeds: [embed] })
    }
}