const { config } = require("./configManager")

module.exports = {
    logChannel: (interaction) => {
        return interaction.client.guilds.cache.get(config.get("logsGuild")).channels.cache.get(config.get("logsChannel"))
    },
    ticketLogChannel: (interaction) => {
        return interaction.client.guilds.cache.get(config.get("logsGuild")).channels.cache.get(config.get("ticketLogsChannel"))
    },
    moderationLogChannel: (interaction) => {
        return interaction.client.guilds.cache.get(config.get("logsGuild")).channels.cache.get(config.get("moderationLogsChannel"))
    }
}