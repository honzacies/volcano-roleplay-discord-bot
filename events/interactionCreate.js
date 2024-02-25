const { getCommand } = require("../managers/commandManager")
const { client } = require("..")
const { isTrusted } = require("../managers/whitelistManager")
const { EmbedBuilder } = require("discord.js")
const { colors } = require("../managers/valuesManager")
const { userBotBlacklisted } = require("../managers/userManager")

module.exports.loadEvent = () => {
    client.on("interactionCreate", (interaction) => {
        if(interaction.isCommand()) {
            if(userBotBlacklisted(interaction.user)) {
                return
            }

            if(getCommand(interaction.commandName)) {
                if(getCommand(interaction.commandName).other.mustBeTrusted === true) {
                    if(isTrusted(interaction)) {
                        if(getCommand(interaction.commandName).other.disabled === true) {
                            let embed = new EmbedBuilder()
                                    .setDescription([
                                        `Tento příkaz je dočasně zakázán.`
                                    ].join("\n"))
                                    .setColor(colors.red)
                                interaction.reply({ embeds: [embed] })
                        } else {
                            getCommand(interaction.commandName).run(interaction)
                        }
                    } else {
                        let embed = new EmbedBuilder()
                            .setDescription(`K tomuto příkazu potřebuješ mít roli \`Trusted\`.`)
                            .setColor(colors.red)
                        interaction.reply({ embeds: [embed], ephemeral: true })
                    }
                } else {
                    if(getCommand(interaction.commandName).other.devOnly === true) {
                        if(interaction.user.id !== "900801159424512020") {
                            let embed = new EmbedBuilder()
                                .setDescription([
                                    `Tento příkaz je pouze pro vývojáře <@900801159424512020>.`
                                ].join("\n"))
                                .setColor(colors.red)
                            interaction.reply({ embeds: [embed] })
                            return
                        } else {
                            if(getCommand(interaction.commandName).other.disabled === true) {
                                let embed = new EmbedBuilder()
                                        .setDescription([
                                            `Tento příkaz je dočasně zakázán.`
                                        ].join("\n"))
                                        .setColor(colors.red)
                                    interaction.reply({ embeds: [embed], ephemeral: true })
                            } else {
                                getCommand(interaction.commandName).run(interaction)
                            }
                        }
                    } else {
                        getCommand(interaction.commandName).run(interaction)
                    }
                }
            }
        }
        if(interaction.isButton()) {
            if(userBotBlacklisted(interaction.user)) {
                return
            }

            require("../interactions/buttons/" + interaction.customId).run(interaction)
        }
        if(interaction.isModalSubmit()) {
            if(userBotBlacklisted(interaction.user)) {
                return
            }
            
            require("../interactions/modals/" + interaction.customId).run(interaction)
        }
        if(interaction.isStringSelectMenu()) {
            if(userBotBlacklisted(interaction.user)) {
                return
            }
            
            require("../interactions/menus/" + interaction.customId).run(interaction)
        }
    })
}