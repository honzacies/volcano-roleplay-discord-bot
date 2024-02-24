const {SlashCommandBuilder, EmbedBuilder} = require("discord.js");
const { isWhitelistRoleValid, isWhitelisted, whiteListRole } = require("../managers/whitelistManager");
const { logChannel } = require("../managers/logsManager");
const { colors } = require("../managers/valuesManager");

module.exports.data = new SlashCommandBuilder()
    .setName("whitelist")
    .setDescription("Spravuje celou kategorii Whitelist.")
    .setDMPermission(false)
    .addSubcommand(command => (
        command
            .setName("add")
            .setDescription("Přidá člověka do Whitelistu.")
            .addUserOption(option => (
                option
                    .setName("user")
                    .setDescription("Uživatel, který bude přidán do whitelistu.")
                    .setRequired(true)
            ))
            .addStringOption(option => (
                option
                    .setName("note")
                    .setDescription(`Zpráva pro daného uživatele.`)
            ))
    ))
    .addSubcommand(command => (
        command
            .setName("remove")
            .setDescription("Odebere člověka z Whitelistu.")
            .addUserOption(option => (
                option
                    .setName("user")
                    .setDescription("Uživatel, který bude odebrán z whitelistu.")
                    .setRequired(true)
            ))
            .addStringOption(option => (
                option
                    .setName("note")
                    .setDescription(`Zpráva pro daného uživatele.`)
            ))
    ))
    .addSubcommand(command => (
        command
            .setName("list")
            .setDescription("Zobrazí seznam všech memberů ve Whitelistu.")
    ))

module.exports.other = {
    mustBeTrusted: true
}

module.exports.run = (interaction) => {
    const command = interaction.options.getSubcommand()
    if(command === "add") {
        const target = interaction.options.getUser("user")
        const note = interaction.options.getString("note")

        if(!isWhitelistRoleValid(interaction)) {
            let embed = new EmbedBuilder()
                .setTitle("Chyba!")
                .setDescription(`Je nutné nastavit novou whitelist roli.`)
                .setColor(colors.red)
            interaction.reply({ embeds: [embed], ephemeral: true })
        } else {
            if(isWhitelisted(interaction, target)) {
                let embed = new EmbedBuilder()
                    .setTitle("Chyba!")
                    .setDescription(`Tento uživatel už je ve whitelistu.`)
                    .setColor(colors.red)
                interaction.reply({ embeds: [embed], ephemeral: true })
            } else {
                try {
                    const member = interaction.guild.members.cache.get(target.id)
                    member.roles.add(whiteListRole(interaction)).catch(e => {
                        if(e) {
                            console.log(e)
                            let embed = new EmbedBuilder()
                                .setTitle("Chyba!")
                                .setDescription(`Bot nemá dostatečné oprávnění k udělování rolí.`)
                                .setColor(colors.red)
                            interaction.channel.send({ embeds: [embed], ephemeral: true })
                            return
                        }
                    })

                    let embed = new EmbedBuilder()
                        .setTitle("Whitelist")
                        .setDescription(`Whitelist byl přidán pro \`${target.username}\``)
                        .setColor(colors.default)
                    interaction.reply({ embeds: [embed], ephemeral: true })

                    let logEmbed = new EmbedBuilder()
                        .setTitle("Přidán uživatel do whitelistu:")
                        .setDescription([
                            `**Uživatel:** <@${target.id}>`,
                            `**Zodpovědný Admin:** <@${interaction.user.id}>`,
                            `**Poznámka od Admina:**`,
                            `\`\`\``,
                            `${note || "Žádná."}`,
                            `\`\`\``
                        ].join("\n"))
                        .setColor(colors.default)
                        .setTimestamp()
                    logChannel(interaction).send({ embeds: [logEmbed] })

                    let dmEmbed = new EmbedBuilder()
                        .setImage("https://media.discordapp.net/attachments/1201907271060430919/1208854954098557009/Gratulujeme.png?ex=65e4cce8&is=65d257e8&hm=d9972d9b38a27f5fe0069a7b41e9e3ec938ce6aa78fbce584a3023f7b20f59df&=")
                        .setDescription([
                            `# Zdravím Tě, ${target.username}!`,
                            `Byl ti přidělen whitelist na našem Discord serveru **Volcano**. Jsme rádi, že jsi zvládl projít whitelistem a doufáme, že se ti bude v RPčku dařit.`,
                            `\u200b`,
                            `**Poznámka od admina:**`,
                            `\`\`\``,
                            `${note || "Žádná."}`,
                            `\`\`\``,
                            `Admin, který ti whitelist udělil: \`${interaction.user.username}\``
                        ].join("\n"))
                        .setColor(colors.default)
                    target.send({ embeds: [dmEmbed] }).catch(e => { if(e) return })
                } catch(e) {
                    if(e) {
                        console.log(e)
                        let embed = new EmbedBuilder()
                            .setTitle("Chyba!")
                            .setDescription(`Bot nemá dostatečné oprávnění k udělování rolí.`)
                            .setColor(colors.red)
                        interaction.reply({ embeds: [embed], ephemeral: true })
                        return
                    }
                }
            }
        }
    }
    if(command === "remove") {
        const target = interaction.options.getUser("user")
        const note = interaction.options.getString("note")

        if(!isWhitelistRoleValid(interaction)) {
            let embed = new EmbedBuilder()
                .setTitle("Chyba!")
                .setDescription(`Je nutné nastavit novou whitelist roli.`)
                .setColor(colors.red)
            interaction.reply({ embeds: [embed], ephemeral: true })
        } else {
            const member = interaction.guild.members.cache.get(target.id)
            if(!isWhitelisted(interaction, target)) {
                let embed = new EmbedBuilder()
                    .setTitle("Chyba!")
                    .setDescription(`Tento uživatel není ve whitelistu.`)
                    .setColor(colors.red)
                interaction.reply({ embeds: [embed], ephemeral: true })
                return
            } else {
                try {
                    member.roles.remove(whiteListRole(interaction)).catch(e => {
                        if(e) {
                            let embed = new EmbedBuilder()
                                .setTitle("Chyba!")
                                .setDescription(`Bot nemá dostatečné oprávnění ke správě rolí.`)
                                .setColor(colors.red)
                            interaction.channel.send({ embeds: [embed], ephemeral: true })
                            return
                        }
                    })

                    let embed = new EmbedBuilder()
                        .setTitle("Whitelist")
                        .setDescription(`Z whitelistu byl odebrán \`${target.username}\``)
                        .setColor(colors.default)
                    interaction.reply({ embeds: [embed], ephemeral: true })

                    let logEmbed = new EmbedBuilder()
                        .setTitle("Uživatel odebrán z whitelistu:")
                        .setDescription([
                            `**Uživatel:** <@${target.id}>`,
                            `**Zodpovědný Admin:** <@${interaction.user.id}>`,
                            `**Poznámka od Admina:**`,
                            `\`\`\``,
                            `${note || "Žádná."}`,
                            `\`\`\``
                        ].join("\n"))
                        .setColor(colors.red)
                        .setTimestamp()
                    logChannel(interaction).send({ embeds: [logEmbed] })

                    let dmEmbed = new EmbedBuilder()
                        .setDescription([
                            `# Ahoj, ${target.username}`,
                            `Je nám líto, ale byl ti odebrán whitelist. Máš možnost se proti tomuto rozhodnutí odvolat na našem Discord serveru.`,
                            `\u200b`,
                            `**Poznámka od admina:**`,
                            `\`\`\``,
                            `${note || "Žádná."}`,
                            `\`\`\``,
                            `Admin, který ti whitelist odebral: \`${interaction.user.username}\``
                        ].join("\n"))
                        .setColor(colors.default)
                        .setImage("https://media.discordapp.net/attachments/1201907271060430919/1208854953507164240/bohuzel.png?ex=65e4cce8&is=65d257e8&hm=91c2485946d76d8b37fe8cb76637a0993b8ef4f24020d52f11a9ddf29976528d&=")
                    target.send({ embeds: [dmEmbed] }).catch(e => { if(e) return })
                } catch(e) {
                    if(e) {
                        let embed = new EmbedBuilder()
                            .setTitle("Chyba!")
                            .setDescription(`Bot nemá dostatečné oprávnění k odebírání rolí.`)
                            .setColor(colors.red)
                        interaction.reply({ embeds: [embed], ephemeral: true })
                        return
                    }
                }
            }
        }
    }
    if (command === "list") {
        if(!isWhitelistRoleValid(interaction)) {
            let embed = new EmbedBuilder()
                .setTitle("Chyba!")
                .setDescription(`Je nutné nastavit novou whitelist roli.`)
                .setColor(colors.red)
            //interaction.reply({ embeds: [embed], ephemeral: true })
            interaction.reply({ content: "Tento příkaz je dočasně zablokován správcem.", ephemeral: true })
            return
        }

        const role = whiteListRole(interaction)

        let embed = new EmbedBuilder()
            .setTitle("Whitelist - Seznam:")
            .setDescription([
                `**Seznam všech lidí ve whitelistu:**`,
                `${role.members.map(m => `<@${m.id}>\n`)}`
            ].join("\n"))
            .setColor(colors.default)
        interaction.reply({ content: "Tento příkaz je dočasně zablokován správcem.", ephemeral: true })
    }
}