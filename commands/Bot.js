const {SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { botWhitelistUser, botBlacklistUser, getBlacklistInfo } = require("../managers/userManager");

module.exports.data = new SlashCommandBuilder()
    .setName("bot")
    .setDescription("Spravuje celou kategorii Bot. (Pouze pro vývojaře @fightfordream)")
    .setDMPermission(false)
    .addSubcommand(command => (
        command
            .setName("blacklist")
            .setDescription("Zakáže uživateli používat bota.")
            .addUserOption(option => (
                option
                    .setName("user")
                    .setDescription(`Uživatel, který dostane blacklist.`)
                    .setRequired(true)
            ))
            .addStringOption(option => (
                option
                    .setName("reason")
                    .setDescription(`Důvod k blacklistu.`)
                    .setRequired(false)
            ))
    ))
    .addSubcommand(command => (
        command
            .setName("whitelist")
            .setDescription("Povolí uživateli používat bota.")
            .addUserOption(option => (
                option
                    .setName("user")
                    .setDescription(`Uživatel, který dostane whitelist.`)
                    .setRequired(true)
            ))
            .addStringOption(option => (
                option
                    .setName("reason")
                    .setDescription(`Důvod k whitelistu.`)
                    .setRequired(false)
            ))
    ))

module.exports.other = {
    devOnly: true,
    mustBeTrusted: false
}

module.exports.run = (interaction) => {
    const command = interaction.options.getSubcommand()
    if(command === "blacklist") {
        const user = interaction.options.getUser("user")
        const reason = interaction.options.getString("reason") || "Žádný."

        if(isTicketBlacklisted(interaction)) {
            let errorEmbed = new EmbedBuilder()
            .setDescription([
                `Uživatel už je v blacklistu.`
            ].join("\n"))
            .setColor(colors.red)
            interaction.reply({ embeds: [errorEmbed], ephemeral: true })
            return
        }

        let embed = new EmbedBuilder()
            .setDescription([
                `# Ahoj, ${user.username}!`,
                `Je nám líto, ale dostal jsi bot blacklist. Co to pro tebe znamená? Nebudeš moct vytvářet nové tickety. Proti tomuto trestu se samozřejmě můžeš odvolat, můžeš například zkusit kontaktovat jednoho z členů našeho Teamu. Bližší informace o blacklistu:`,
                `\u200b`,
                `**Důvod:** \`\`\`${reason}\`\`\``,
                `Zodpovědný moderátor: <@${interaction.user.id}>`,
            ].join("\n"))
            .setColor(colors.default)
            .setTimestamp()

        let logEmbed = new EmbedBuilder()
            .setTitle("Bot - Blacklist")
            .setDescription([
                `**Důvod:** \`\`\`${reason}\`\`\``,
                `Zodpovědný moderátor: <@${interaction.user.id}>`,
            ].join("\n"))
            .setColor(colors.default)
            .setTimestamp()

        let interactionEmbed = new EmbedBuilder()
            .setDescription([
                `Bot Blacklist pro <@${user.id}> byl úspěšně udělen.`,
            ].join("\n"))
            .setColor(colors.default)

        user.send({ embeds: [embed] })
        interaction.reply({ embeds: [interactionEmbed], ephemeral: true })
        moderationLogChannel(interaction).send({ embeds: [logEmbed] })
        botBlacklistUser(interaction, reason, user)
    }
    if(command === "whitelist") {
        const user = interaction.options.getUser("user")
        const reason = interaction.options.getString("reason") || "Žádný."

        if(!isTicketBlacklisted(interaction)) {
            let errorEmbed = new EmbedBuilder()
            .setDescription([
                `Uživatel už je ve whitelistu.`
            ].join("\n"))
            .setColor(colors.red)
            interaction.reply({ embeds: [errorEmbed], ephemeral: true })
            return
        }

        let embed = new EmbedBuilder()
            .setDescription([
                `# Ahoj, ${user.username}!`,
                `Máme pro tebe super zprávu! Byl ti zrušen bot blacklist. Znamená to, že máš znovu přístup k funkcím bota a můžeš ho znovu používat.`,
                `\u200b`,
                `**Důvod:** \`\`\`${reason}\`\`\``,
                `Zodpovědný moderátor: <@${interaction.user.id}>`,
            ].join("\n"))
            .setColor(colors.default)
            .setTimestamp()

        let logEmbed = new EmbedBuilder()
            .setTitle("Bot - Whitelist")
            .setDescription([
                `**Důvod:** \`\`\`${reason}\`\`\``,
                `Zodpovědný moderátor: <@${interaction.user.id}>`,
            ].join("\n"))
            .setColor(colors.default)
            .setTimestamp()

        let interactionEmbed = new EmbedBuilder()
            .setDescription([
                `Bot Whitelist pro <@${user.id}> byl úspěšně udělen.`,
            ].join("\n"))
            .setColor(colors.default)

        user.send({ embeds: [embed] })
        interaction.reply({ embeds: [interactionEmbed], ephemeral: true })
        moderationLogChannel(interaction).send({ embeds: [logEmbed] })
        botWhitelistUser(user)
    }
    if(command === "blacklist-info") {
        const user = interaction.options.getUser("user")

        if(!isTicketBlacklisted(interaction)) {
            let errorEmbed = new EmbedBuilder()
            .setDescription([
                `Uživatel není v blacklistu.`
            ].join("\n"))
            .setColor(colors.red)
            interaction.reply({ embeds: [errorEmbed], ephemeral: true })
            return
        }

        const info = getBlacklistInfo(user)

        let embed = new EmbedBuilder()
            .setTitle(`${user.username}`)
            .setDescription([
                `**Důvod:** \`\`\`${info.reason}\`\`\``,
                `Zodpovědný moderátor: <@${info.by}>`,
                `Přístup odebrán: ${info.since}`
            ].join("\n"))
            .setColor(colors.default)
        interaction.reply({ embeds: [embed], ephemeral: true })
    }
}