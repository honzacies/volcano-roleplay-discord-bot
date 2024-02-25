const { serverStatsConfig } = require("../managers/configManager")
const { client } = require("..")

module.exports.loadEvent = () => {
    client.on("guildMemberRemove", (member) => {
        if(member.guild.id !== "1201460273060532294") return

        if(serverStatsConfig.get("disabled") === false) {
            const members = member.guild.channels.cache.get(serverStatsConfig.get("members"))
            const channelName = members.name.split(":")
                members.setName(channelName[0] + ": " + Math.floor(parseInt(channelName[1].trim()) - 1)).then(() => {
                    console.log(`[ServerStats] Upraven "members" kanál - ${members.name}`)
                }).catch(e => { if (e) { console.log(e) } })
        }
    })
}