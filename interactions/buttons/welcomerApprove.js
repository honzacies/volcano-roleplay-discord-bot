const { welcomerConfigFile } = require("../../managers/configManager")
const { isTrusted } = require("../../managers/welcomerManager")

module.exports.run = (interaction) => {
    if(!isTrusted(interaction)) {
        interaction.reply({ content: "Nemáš oprávnění!", ephemeral: true })
    }
    interaction.reply({ content: "Welcomer byl úspěšně nastaven a bude odesílat zprávy do <#" + welcomerConfigFile.get("channelId") + ">" })
}