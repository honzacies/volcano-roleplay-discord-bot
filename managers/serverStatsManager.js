const { ButtonBuilder, ButtonStyle } = require("discord.js")

module.exports = {
    buttons: {
        addButton: () => {
            const button = new ButtonBuilder()
                .setLabel("Přidat statistiku")
                .setEmoji("🔒")
                .setCustomId("serverStatsAdd")
                .setStyle(ButtonStyle.Danger)
            return button
        },
    }
}