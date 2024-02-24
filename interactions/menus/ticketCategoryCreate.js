const { EmbedBuilder, PermissionFlagsBits, ActionRowBuilder } = require("discord.js")
const { logChannel } = require("../../managers/logsManager")
const { create, extendCounter, buttons, isTicketBlacklisted } = require("../../managers/ticketManager")
const { colors, tickets } = require("../../managers/valuesManager")

module.exports.run = (interaction) => {
    const newTicketCount = extendCounter()
    const ticketCount = newTicketCount.toString().padStart(4, "0")

    const ticketCategory = interaction.guild.channels.cache.get(tickets.channelIds[interaction.values[0]])
    if (!ticketCategory) {
        let logEmbed = new EmbedBuilder()
            .setTitle("Chyba!")
            .setDescription(`Je nutné nastavit ID kategorie pro \`${tickets.categories[interaction.values[0]]}\`!`)
            .setColor(colors.red)
        logChannel(interaction).send({ embeds: [logEmbed] })
        
        let errorEmbed = new EmbedBuilder()
            .setTitle("Chyba!")
            .setDescription("Moc se ti omlouváme za potíže, ale tvůj ticket nebyl vytvořen. **Prosím, nahlaš <@900801159424512020> tuto chybu.**")
            .setColor(colors.red)
        interaction.reply({ embeds: [errorEmbed], ephemeral: true })
        return
    }

    if(isTicketBlacklisted(interaction)) {
        let errorEmbed = new EmbedBuilder()
            .setTitle("Chyba!")
            .setDescription("Vypadá to, že máš zákaz vytvářet tickety.")
            .setColor(colors.red)
        interaction.reply({ embeds: [errorEmbed], ephemeral: true })
        return
    }

    interaction.guild.channels.create({
        parent: ticketCategory, name: `${tickets.ticketNames[interaction.values[0]]}-${interaction.user.username}-${ticketCount}`, reason: `${interaction.user.username} žádal o vytvoření ticketu s kategorií ${tickets.categories[interaction.values[0]]}`, permissionOverwrites: [
            {
                id: interaction.user.id,
                allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.AttachFiles, PermissionFlagsBits.ReadMessageHistory, PermissionFlagsBits.AddReactions]
            },
            {
                id: "1202343440474718208",
                allow: [PermissionFlagsBits.ViewChannel]
            },
            {
                id: "1202344327712346183",
                allow: [PermissionFlagsBits.ViewChannel]
            },
            {
                id: "1202336846445826069",
                allow: [PermissionFlagsBits.ViewChannel]
            },
            {
                id: interaction.guild.roles.everyone.id,
                deny: [PermissionFlagsBits.ViewChannel]
            }
        ]
    }).then(ticketChannel => {
        let ticketSuccessEmbed = new EmbedBuilder()
            .setTitle("Tickets")
            .setDescription("Tvůj ticket byl úspěsně vytvořen. <#" + ticketChannel.id + ">")
            .setColor(colors.default)
        let ticketCreateEmbed = new EmbedBuilder()
            .setTitle("Vítej, " + interaction.user.username)
            .setDescription(tickets.ticketDescriptions[interaction.values[0]])
            .setColor(colors.default)
        interaction.reply({ embeds: [ticketSuccessEmbed], ephemeral: true })

        create(ticketChannel.id, interaction)

        const row = new ActionRowBuilder()
            .addComponents(buttons.closeButton())

        ticketChannel.send({ embeds: [ticketCreateEmbed], components: [row] })
    })
}