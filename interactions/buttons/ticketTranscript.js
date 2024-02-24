const { EmbedBuilder } = require("discord.js")
const { ticketLogChannel } = require("../../managers/logsManager")
const { colors } = require("../../managers/valuesManager")

module.exports.run = (interaction) => {
    interaction.channel.send({ content: "Vytvářím transcript kanálu..."}).then(async (message) => {
        const transcript = require("discord-html-transcripts")
                    const attachment = await transcript.createTranscript(interaction.channel, { returnType: "attachment", filename: "transcript-" + interaction.channel.name + ".html", limit: -1, poweredBy: false, footerText: `Zaznamenáno {number} zpráv.` })

        let embed = new EmbedBuilder()
            .setTitle("Ticket - Transcript")
            .setDescription([
                `**Zodpovědný člověk:** \`@${interaction.user.username} [${interaction.user.id}]\``,
                `**Ticket:** \`${interaction.channel.name}\``,
            ].join("\n"))
            .setColor(colors.red)
        ticketLogChannel(interaction).send({ embeds: [embed] })
        interaction.reply({content: "Transcript byl vytvořen.", ephemeral: true, files: [attachment] })
        ticketLogChannel(interaction).send({ content: `Transcript pro \`${interaction.channel.name}\``, files: [attachment] })
        
        message.edit({ content: "Byl vytvořen Transcript ticketu na žádost <@" + interaction.user.id + ">" + ". "})
    })
}