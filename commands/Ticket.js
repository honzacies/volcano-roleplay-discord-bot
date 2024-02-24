const {
    SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder
} = require("discord.js");
const { colors } = require("../managers/valuesManager");
const { isTicket, isManager, addMember, removeMember, isClosed, deleteTicket, ticketInfo, closeTicket, open, blackListMember, whiteListMember, isTicketBlacklisted, getBlacklistInfo } = require("../managers/ticketManager");
const { ticketLogChannel, moderationLogChannel } = require("../managers/logsManager");

module.exports.data = new SlashCommandBuilder()
    .setName("ticket")
    .setDescription("Spravuje celou kategorii Ticket.")
    .setDMPermission(false)
    .addSubcommand(command => (
        command
            .setName("setup")
            .setDescription("Pomáhá vytvořit embed pro tvorbu ticketů, dále připravuje kanály apod.")
            .addChannelOption(channel => (
                channel
                    .setName("kanal")
                    .setDescription("Kanál, kde se odešle embed.")
                    .setRequired(true)
            ))
            .addStringOption(embed => (
                embed
                    .setName("title")
                    .setDescription("Nadpis v embedu.")
                    .setRequired(true)
            ))
            .addStringOption(embed => (
                embed
                    .setName("obsah")
                    .setDescription("Text, který bude v embedu.")
                    .setRequired(true)
            ))
            .addStringOption(color => (
                color
                    .setName("hex")
                    .setDescription("Hex kód barvy embedu (Bez #). \"Random\" pokud má být náhodná.")
                    .setRequired(true)
                    .setMinLength(6)
                    .setMaxLength(6)
            ))
    ))
    .addSubcommand(command => (
        command
            .setName("add-member")
            .setDescription("Přidá membera do ticketu.")
            .addUserOption(option => (
                option
                    .setName("member")
                    .setDescription("Member, který má být přidán do ticketu.")
                    .setRequired(true)
            ))
    ))
    .addSubcommand(command => (
        command
            .setName("remove-member")
            .setDescription("Odebere membera z ticketu.")
            .addUserOption(option => (
                option
                    .setName("member")
                    .setDescription("Member, který má být přidán do ticketu.")
                    .setRequired(true)
            ))
    ))
    .addSubcommand(command => (
        command
            .setName("info")
            .setDescription("Zobrazí info o ticketu.")
    ))
    .addSubcommand(command => (
        command
            .setName("close")
            .setDescription("Uzavře ticket.")
    ))
    .addSubcommand(command => (
        command
            .setName("open")
            .setDescription("Otevře ticket.")
    ))
    .addSubcommand(command => (
        command
            .setName("delete")
            .setDescription("Smaže ticket.")
            .addBooleanOption(option => (
                option
                    .setName("transcript")
                    .setDescription("Vytvoří soubor obsahující celý průběh ticketu.")
                    .setRequired(true)
            ))
    ))
    .addSubcommand(command => (
        command
            .setName("blacklist")
            .setDescription(`Zakáže dané osobě vytvářet tickety.`)
            .addUserOption(option => (
                option
                    .setName("user")
                    .setDescription(`Uživatel, který dostane blacklist.`)
                    .setRequired(true)
            ))
            .addStringOption(option => (
                option
                    .setName("reason")
                    .setDescription("Důvod blacklistu.")
                    .setRequired(false)
            ))
    ))
    .addSubcommand(command => (
        command
            .setName("blacklist-info")
            .setDescription(`Zobrazí bližší info o ticket blacklistu u člověka.`)
            .addUserOption(option => (
                option
                    .setName("user")
                    .setDescription(`Uživatel, který dostane blacklist.`)
                    .setRequired(true)
            ))
    ))
    .addSubcommand(command => (
        command
            .setName("whitelist")
            .setDescription(`Povolí dané osobě vytvářet tickety.`)
            .addUserOption(option => (
                option
                    .setName("user")
                    .setDescription(`Uživatel, který dostane whitelist.`)
                    .setRequired(true)
            ))
            .addStringOption(option => (
                option
                    .setName("reason")
                    .setDescription("Důvod whitelistu.")
                    .setRequired(false)
            ))
    ))

module.exports.other = {
    mustBeTrusted: true
}

module.exports.run = (interaction) => {
    const command = interaction.options.getSubcommand()

    if (command === "setup") {
        const channel = interaction.options.getChannel("kanal")
        const title = interaction.options.getString("title")
        const content = interaction.options.getString("obsah")
        const color = interaction.options.getString("hex")

        interaction.reply({ content: `Odeslal jsem embed do <#${channel.id}>.` })

        const select = new StringSelectMenuBuilder()
            .setCustomId("ticketCategoryCreate")
            .setPlaceholder("Vyber si kategorii ticketu...")
            .setMinValues(1)
            .setMaxValues(1)
            .addOptions(
                new StringSelectMenuOptionBuilder()
                    .setLabel("Developer")
                    .setValue("developer")
                    .setDescription("Vyber, pokud mas zajem byt nas developer.")
                    .setEmoji("1204125104468918292"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Podpora")
                    .setValue("podpora")
                    .setDescription("Vyber, pokud chces mluvit s nasi podporou.")
                    .setEmoji("1204125103156101210"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("VIP")
                    .setValue("vipTebex")
                    .setDescription("Vyber, pokud mas potize s VIP.")
                    .setEmoji("1204125101747085352"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Stížnost")
                    .setValue("stiznostNaAT")
                    .setDescription("Vyber, pokud mas stiznost na nas AT.")
                    .setEmoji("1204125099121184860"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Frakce")
                    .setValue("frakce")
                    .setDescription("Vyber, pokud chces vytvorit novou frakci.")
                    .setEmoji("1204125097095602177"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Reporty")
                    .setValue("reporty")
                    .setDescription("Vyber, pokud chces nahlasit hrace.")
                    .setEmoji("1204125094645993563"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Unban")
                    .setValue("unban")
                    .setDescription("Vyber, pokud chces unban.")
                    .setEmoji("1205246938325459044")
            )

        const row = new ActionRowBuilder()
            .addComponents(select)

        let embed = new EmbedBuilder()
            .setTitle(title)
            .setDescription(content)
            .setColor(color)
        channel.send({ embeds: [embed], components: [row] })
    }
    if (command === "add-member") {
        const member = interaction.options.getUser("member")

        if (isTicket(interaction) == false) {
            let wrongChannelEmbed = new EmbedBuilder()
                .setDescription(`Tento kanál není ticket, nebo je ticket zavřený.`)
                .setColor(colors.red)
            interaction.reply({ embeds: [wrongChannelEmbed], ephemeral: true })
            return
        }

        if (!isManager(interaction)) {
            let embed = new EmbedBuilder()
                .setDescription(`Nemáš oprávnění přidávat členy do ticketu.`)
                .setColor(colors.red)
            interaction.reply({ embeds: [embed], ephemeral: true })
            return
        }

        addMember(interaction, member)

        let embed = new EmbedBuilder()
            .setDescription(`Do ticketu byl přidán <@${member.id}>`)
            .setColor(colors.yellow)
        interaction.reply({ embeds: [embed] })
    }
    if (command === "remove-member") {
        const member = interaction.options.getUser("member")

        if (isTicket(interaction) == false) {
            let wrongChannelEmbed = new EmbedBuilder()
                .setDescription(`Tento kanál není ticket, nebo je ticket zavřený.`)
                .setColor(colors.red)
            interaction.reply({ embeds: [wrongChannelEmbed], ephemeral: true })
            return
        }

        if (!isManager(interaction)) {
            let embed = new EmbedBuilder()
                .setDescription(`Nemáš oprávnění odebírat členy z ticketu.`)
                .setColor(colors.red)
            interaction.reply({ embeds: [embed], ephemeral: true })
            return
        }

        removeMember(interaction, member)

        let embed = new EmbedBuilder()
            .setDescription(`Z ticketu byl odebrán <@${member.id}>`)
            .setColor("Yellow")
        interaction.reply({ embeds: [embed] })
    }
    if (command === "info") {
        const info = ticketInfo(interaction)

        let embed = new EmbedBuilder()
            .setTitle("Ticket Info")
            .setDescription([
                `**Tvůrce:** ${info.creator}`,
                `**Vytvořen:** \`${info.createdAt}\``,
                `**Kategorie:** \`${info.category}\``,
                `**Účastníci [${info.members.length}]: ** ${info.members.map(m => `<@${m}>`)}`,
            ].join("\n"))
            .setColor("#fcba03")
        interaction.reply({ embeds: [embed] })
    }
    if (command === "close") {
        if (isClosed(interaction)) {
            let alreadyClosedEmbed = new EmbedBuilder()
                .setDescription(`Ticket je již uzavřen.`)
                .setColor(colors.red)
            interaction.reply({ embeds: [alreadyClosedEmbed], ephemeral: true })
            return
        }

        closeTicket(interaction)

        let closedEmbed = new EmbedBuilder()
            .setDescription(`Ticket byl uzavřen \`${interaction.user.username}\`.`)
            .setColor(colors.red)

        const row = new ActionRowBuilder()
            .addComponents(buttons.deleteButton())
            .addComponents(buttons.transcriptButton())

        interaction.reply({ embeds: [closedEmbed], components: [row] })
    }
    if (command === "open") {
        if (!isClosed(interaction)) {
            let alreadyOpenedEmbed = new EmbedBuilder()
                .setDescription(`Ticket je již otevřen.`)
                .setColor(colors.red)
            interaction.reply({ embeds: [alreadyOpenedEmbed], ephemeral: true })
            return
        }

        let openedEmbed = new EmbedBuilder()
            .setDescription(`Ticket byl otevřen \`${interaction.user.username}\`.`)
            .setColor(colors.blue)
        interaction.reply({ embeds: [openedEmbed] })
        open(interaction)
    }
    if (command === "delete") {
        if (isManager(interaction)) {
            const doTranscript = interaction.options.getBoolean("transcript")
            if (doTranscript) {
                interaction.channel.send({ content: "Vytvářím transcript kanálu..." }).then(async () => {
                    const transcript = require("discord-html-transcripts")
                    const attachment = await transcript.createTranscript(interaction.channel, { returnType: "attachment", filename: "transcript-" + interaction.channel.name + ".html", limit: -1, poweredBy: false, footerText: `Zaznamenáno {number} zpráv.` })

                    let embed = new EmbedBuilder()
                        .setTitle("Ticket - Smazání")
                        .setDescription([
                            `**Zodpovědný člověk:** \`@${interaction.user.username} [${interaction.user.id}]\``,
                            `**Ticket:** \`${interaction.channel.name}\``,
                        ].join("\n"))
                        .setColor(colors.red)
                    ticketLogChannel(interaction).send({ embeds: [embed] })
                    ticketLogChannel(interaction).send({ content: `Transcript pro \`${interaction.channel.name}\``, files: [attachment] })

                    deleteTicket(interaction)
                })
            } else {
                deleteTicket(interaction)
            }
        } else {
            let embed = new EmbedBuilder()
                .setDescription("Nemáš oprávnění mazat tickety.")
                .setColor(colors.red)
            interaction.reply({ embeds: [embed] })
        }
    }
    if (command === "whitelist") {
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
                `Máme pro tebe super zprávu! Byl ti zrušen ticket blacklist. Znamená to, že máš znovu přístup k ticketům a můžeš je znovu používat.`,
                `\u200b`,
                `**Důvod:** \`\`\`${reason}\`\`\``,
                `Zodpovědný moderátor: <@${interaction.user.id}>`,
            ].join("\n"))
            .setColor(colors.default)
            .setTimestamp()

        let logEmbed = new EmbedBuilder()
            .setTitle("Ticket - Whitelist")
            .setDescription([
                `**Důvod:** \`\`\`${reason}\`\`\``,
                `Zodpovědný moderátor: <@${interaction.user.id}>`,
            ].join("\n"))
            .setColor(colors.default)
            .setTimestamp()

        let interactionEmbed = new EmbedBuilder()
            .setDescription([
                `Ticket Whitelist pro <@${user.id}> byl úspěšně udělen.`,
            ].join("\n"))
            .setColor(colors.default)

        user.send({ embeds: [embed] })
        interaction.reply({ embeds: [interactionEmbed], ephemeral: true })
        moderationLogChannel(interaction).send({ embeds: [logEmbed] })
        whiteListMember(user)
    }
    if (command === "blacklist") {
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
                `Je nám líto, ale dostal jsi ticket blacklist. Co to pro tebe znamená? Nebudeš moct vytvářet nové tickety. Proti tomuto trestu se samozřejmě můžeš odvolat, můžeš například zkusit kontaktovat jednoho z členů našeho Teamu. Bližší informace o blacklistu:`,
                `\u200b`,
                `**Důvod:** \`\`\`${reason}\`\`\``,
                `Zodpovědný moderátor: <@${interaction.user.id}>`,
            ].join("\n"))
            .setColor(colors.default)
            .setTimestamp()

        let logEmbed = new EmbedBuilder()
            .setTitle("Ticket - Blacklist")
            .setDescription([
                `**Důvod:** \`\`\`${reason}\`\`\``,
                `Zodpovědný moderátor: <@${interaction.user.id}>`,
            ].join("\n"))
            .setColor(colors.default)
            .setTimestamp()

        let interactionEmbed = new EmbedBuilder()
            .setDescription([
                `Ticket Blacklist pro <@${user.id}> byl úspěšně udělen.`,
            ].join("\n"))
            .setColor(colors.default)

        user.send({ embeds: [embed] })
        interaction.reply({ embeds: [interactionEmbed], ephemeral: true })
        moderationLogChannel(interaction).send({ embeds: [logEmbed] })
        blackListMember(interaction, reason, user)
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