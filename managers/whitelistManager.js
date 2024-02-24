const { config } = require("./configManager")

module.exports = {
    isTrusted: (interaction) => {
        return interaction.member.roles.cache.has(config.get("trustedRole"))
    },
    isWhitelistRoleValid: (interaction) => {
        return interaction.guild.roles.cache.has(config.get("whitelistRole"))
    },
    isWhitelisted: (interaction, target) => {
        return interaction.guild.members.cache.get(target.id).roles.cache.has(config.get("whitelistRole"))
    },
    whiteListRole: (interaction) => {
        return interaction.guild.roles.cache.get(config.get("whitelistRole"))
    }
}