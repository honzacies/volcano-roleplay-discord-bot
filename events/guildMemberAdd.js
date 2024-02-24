const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js")
const { config } = require("../managers/configManager")
const { client } = require("..")
const { createUser } = require("../managers/userManager")

module.exports.loadEvent = () => {
    client.on("guildMemberAdd", (member) => {
        if(member.guild.id !== "1201460273060532294") return
        const components = new ActionRowBuilder()

        createUser(member.user)

        if(config.get("disabled")) return

        config.get("buttons").forEach(button => {
            const customButton = new ButtonBuilder()
                .setLabel(button.buttonName)
                .setURL(button.buttonLink)
                .setStyle(ButtonStyle.Link)
            
            components.addComponents(customButton)
        })

        let embed = new EmbedBuilder()
            .setImage("https://cdn.discordapp.com/attachments/1113180810200232059/1208823829015699456/Vitejte.png")
            .setDescription(config.get("messageContent").replace("{username}", member.user.username).replace("\\n", "\n"))
            .setColor(config.get("color"))
            .setImage(config.get("image"))
        member.guild.channels.cache.get(config.get("channelId")).send({ embeds: [embed], components: [components] })
    })
}