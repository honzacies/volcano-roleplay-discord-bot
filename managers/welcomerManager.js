const { welcomerConfigFile } = require("./configManager")

module.exports = {
    isManager: (interaction) => {
        if (interaction.member.roles.cache.has("1202343440474718208")
        || interaction.member.roles.cache.has("1202344327712346183")
        || interaction.member.roles.cache.has("1202336846445826069")
        || interaction.member.roles.cache.has("1201515185731543171")
        || interaction.member.roles.cache.has("1201593028582846545")
        || interaction.member.roles.cache.has("1201468271283683339")
        || interaction.member.roles.cache.has("1201514302029434900")
        || interaction.member.roles.cache.has("1202336846445826069")) {
            return true
        } else {
            return false
        }
    },
    setWelcomer: (channelStartId, channelId, messageContent, color) => {
        welcomerConfigFile.set("channelStartId", channelStartId)
        welcomerConfigFile.set("channelId", channelId)
        welcomerConfigFile.set("messageContent", messageContent)
        welcomerConfigFile.set("color", color)
    },
    resetWelcomer: () => {
        welcomerConfigFile.set("channelStartId", "")
        welcomerConfigFile.set("channelId", "")
        welcomerConfigFile.set("messageContent", "")
        welcomerConfigFile.set("color", "")
        welcomerConfigFile.set("buttons", [])
        welcomerConfigFile.set("channelStartId", "")
    },
    isEnabled: () => {
        return welcomerConfigFile.get("disabled")
    },
    enable: () => {
        welcomerConfigFile.set("disabled", false)
    },
    disable: () => {
        welcomerConfigFile.set("disabled", true)
    },
    buttons: {
        addButton: () => {
            const addButton = new ButtonBuilder()
                .setEmoji("➕")
                .setCustomId("welcomerAddButton")
                .setLabel("Přidat Tlačítko")
                .setStyle(ButtonStyle.Primary)
            return addButton
        },
        approveButton: () => {
            const approveButton = new ButtonBuilder()
                .setEmoji("✅")
                .setCustomId("welcomerApprove")
                .setLabel("Uložit")
                .setStyle(ButtonStyle.Success)
            return approveButton
        }
    }
}