const { EmbedBuilder, SlashCommandBuilder, ChannelType, ActionRowBuilder } = require("discord.js");
const { colors } = require("../managers/valuesManager");
const { buttons } = require("../managers/serverStatsManager");
const { config, serverStatsConfig } = require("../managers/configManager");

module.exports.data = new SlashCommandBuilder()
    .setName("serverstats")
    .setDescription("Spravuje celou kategorii ServerStats.")
    .setDMPermission(false)
    .addSubcommand(command => (
        command
            .setName("setup")
            .setDescription(`Pomáhá nastavit ServerStats.`)
            .addStringOption(option => (
                option
                    .setName("type")
                    .setDescription("Typ kanálů, které budou sloužit pro ServerStats.")
                    .setRequired(true)
                    .addChoices(
                        { name: "Voice", value: "voice" },
                        { name: "Stage", value: "stage" }
                    )
            ))
    ))
    .addSubcommand(command => (
        command
            .setName("disable")
            .setDescription(`Dočasně vypne ServerStats.`)
    ))
    .addSubcommand(command => (
        command
            .setName("enable")
            .setDescription(`Zapne znovu ServerStats.`)
    ))

module.exports.other = {
    mustBeTrusted: true,
    disabled: true
}

module.exports.run = async (interaction) => {
    const subcommand = interaction.options.getSubcommand()
    if (subcommand === "setup") {
        const type = interaction.options.getString("type")

        const channelTypes = {
            voice: ChannelType.GuildVoice,
            stage: ChannelType.GuildStageVoice
        }

        const channels = [
            {
                gets: "members",
                display: "Members: <members>",
            },
            {
                gets: "whiteListed",
                display: "Whitelisted: <whitelisted>"
            },
        ]

        let embed = new EmbedBuilder()
            .setDescription([
                "Seznam kanálů:",
                `\`${channels.map(ch => `${ch.gets}`).join(", ")}\``,
                `\u200b`,
            ].join("\n"))
            .setColor(colors.default)

        const finalType = channelTypes[type]

        const guildMembers = await interaction.guild.members.fetch()

        const guild = interaction.guild
        const category = await guild.channels.create({ name: "📊 SERVER STATS 📊", type: ChannelType.GuildCategory, position: 1 })
        const members = await guild.channels.create({ name: `${channels[0].display.replace("<members>", guildMembers.filter(m => !m.user.bot).size)}`, type: finalType, parent: category })
        const whitelisted = await guild.channels.create({ name: `${channels[1].display.replace("<whitelisted>", guildMembers.filter(m => m.roles.cache.get(config.get("whitelistRole"))).size)}`, type: finalType, parent: category })

        serverStatsConfig.set("members", members.id)
        serverStatsConfig.set("whitelisted", whitelisted.id)
        
        interaction.reply({ embeds: [embed], ephemeral: true })
    }
    if (subcommand === "enable") {
        if(serverStatsConfig.get("disabled") === false) {
            let embed = new EmbedBuilder()
                .setDescription(`ServerStats je aktivní.`)
                .setColor(colors.red)
            interaction.reply({ embeds: [embed], ephemeral: true })
        } else {
            let embed = new EmbedBuilder()
                .setDescription(`ServerStats je nyní aktivní.`)
                .setColor(colors.default)
            interaction.reply({ embeds: [embed], ephemeral: true })

            serverStatsConfig.set("disabled", false)

            const guildMembers = await interaction.guild.members.fetch()
            const members = interaction.guild.channels.cache.get(serverStatsConfig.get("members"))
            if(members) {
                const channelName = members.name.split(":")
                members.setName(channelName[0] + ": " + guildMembers)
            }
        }
    }
    if (subcommand === "disable") {
        if(serverStatsConfig.get("disabled") === true) {
            let embed = new EmbedBuilder()
                .setDescription(`ServerStats je neaktivní.`)
                .setColor(colors.red)
            interaction.reply({ embeds: [embed], ephemeral: true })
        } else {
            let embed = new EmbedBuilder()
                .setDescription(`ServerStats je nyní neaktivní.`)
                .setColor(colors.default)
            interaction.reply({ embeds: [embed], ephemeral: true })

            serverStatsConfig.set("disabled", true)
        }
    }
}