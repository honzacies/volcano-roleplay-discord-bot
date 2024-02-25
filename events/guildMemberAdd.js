const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js")
const { serverStatsConfig, welcomerConfigFile } = require("../managers/configManager")
const { client } = require("..")
const { createUser } = require("../managers/userManager")

module.exports.loadEvent = () => {
    client.on("guildMemberAdd", (member) => {
        if (member.guild.id !== "1201460273060532294") return
        const components = new ActionRowBuilder()

        createUser(member.user)

        if (serverStatsConfig.get("disabled") === false) {
            const members = member.guild.channels.cache.get(serverStatsConfig.get("members"))
            const channelName = members.name.split(":")
            members.setName(channelName[0] + ": " + Math.floor(parseInt(channelName[1].trim()) + 1)).then(() => {
                console.log(`[ServerStats] Upraven "members" kanál - ${members.name}`)
            }).catch(e => { if (e) { console.log(e) } })
        }

        if (welcomerConfigFile.get("disabled")) return

        welcomerConfigFile.get("buttons").forEach(button => {
            const customButton = new ButtonBuilder()
                .setLabel(button.buttonName)
                .setURL(button.buttonLink)
                .setStyle(ButtonStyle.Link)

            components.addComponents(customButton)
        })

        let embed = new EmbedBuilder()
            .setImage("https://cdn.discordapp.com/attachments/1113180810200232059/1208823829015699456/Vitejte.png")
            .setDescription(welcomerConfigFile.get("messageContent").replace("{username}", member.user.username).replace("\\n", "\n"))
            .setColor(welcomerConfigFile.get("color"))
            .setImage(welcomerConfigFile.get("image"))
        member.guild.channels.cache.get(welcomerConfigFile.get("channelId")).send({ embeds: [embed], components: [components] })
    })
}