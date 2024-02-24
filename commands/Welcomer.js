const { SlashCommandBuilder, EmbedBuilder, ButtonStyle, ButtonBuilder, ActionRowBuilder } = require("discord.js");
const { buttons, setWelcomer, resetWelcomer, enable, disable, isManager, isEnabled } = require("../managers/welcomerManager");
const { welcomerConfigFile } = require("../managers/configManager");
const { colors } = require("../managers/valuesManager");

module.exports.data = new SlashCommandBuilder()
    .setName("welcomer")
    .setDescription("Spravuje celou kategorii Welcomer.")
    .setDMPermission(false)
    .addSubcommand(command => (
        command
            .setName("setup")
            .setDescription("Pomáhá Welcomer nastavit.")
            .addChannelOption(channel => (
                channel
                    .setName("kanal")
                    .setDescription("Kanál, kde se budou posílat embedy.")
                    .setRequired(true)
            ))
            .addStringOption(embed => (
                embed
                    .setName("obsah")
                    .setDescription("Text, který bude v embedu. {username} vrátí automaticky jméno člověka, který se připojil.")
                    .setRequired(true)
            ))
            .addStringOption(color => (
                color
                    .setName("hex")
                    .setDescription("Hex kód barvy embedu (Bez #). \"Random\" pokud má být náhodná.")
                    .setRequired(true)
                    .setMaxLength(6)
            ))
    ))
    .addSubcommand(command => (
        command
            .setName("reset")
            .setDescription("Resetuje všechny hodnoty.")
    ))
    .addSubcommand(command => (
        command
            .setName("enable")
            .setDescription("Aktivuje Welcomer, pokud byl deaktivován.")
    ))
    .addSubcommand(command => (
        command
            .setName("disable")
            .setDescription("Deaktivuje Welcomer, pokud byl aktivován.")
    ))
    .addSubcommand(command => (
        command
            .setName("preview")
            .setDescription("Slouží k ukázce náhledu embedu, který se bude posílat do welcome channelu.")
    ))

module.exports.other = {
    mustBeTrusted: true
}

module.exports.run = (interaction) => {
    const command = interaction.options.getSubcommand()
    if (command === "setup") {
        if (!isManager(interaction)) {
            let error = new EmbedBuilder()
                .setTitle("Chyba")
                .setDescription(`Potřebuješ mít oprávnění k tomuto příkazu!`)
                .setColor(colors.red)
            interaction.reply({ embeds: [error], ephemeral: true })
            return
        }

        const targetChannel = interaction.options.getChannel("kanal")
        const embedContent = interaction.options.getString("obsah")
        const embedColor = interaction.options.getString("hex")

        const components = new ActionRowBuilder().addComponents(buttons.addButton, buttons.approveButton)

        let embed = new EmbedBuilder()
            .setTitle("Náhled")
            .setDescription(embedContent.replace("{username}", interaction.user.username))
            .setColor(embedColor)
        interaction.reply({ embeds: [embed], ephemeral: false, components: [components] })

        setWelcomer(interaction.channel.id, targetChannel.id, embedContent, embedColor)
    }
    if (command === "reset") {
        if (!isManager(interaction)) {
            let error = new EmbedBuilder()
                .setTitle("Chyba")
                .setDescription(`Potřebuješ mít oprávnění k tomuto příkazu!`)
                .setColor(colors.red)
            interaction.reply({ embeds: [error], ephemeral: true })
            return
        }

        let embed = new EmbedBuilder()
            .setTitle("Welcomer")
            .setDescription(`Hodnoty byly resetovány.`)
            .setColor(colors.default)
        interaction.reply({ embeds: [embed], ephemeral: false })

        resetWelcomer()
    }
    if (command === "enable") {
        if (!isManager(interaction)) {
            let error = new EmbedBuilder()
                .setTitle("Chyba")
                .setDescription(`Potřebuješ mít oprávnění k tomuto příkazu!`)
                .setColor(colors.red)
            interaction.reply({ embeds: [error], ephemeral: true })
            return
        }

        if (isEnabled()) {
            let embed = new EmbedBuilder()
                .setTitle("Welcomer")
                .setDescription(`Welcomer je již aktivován.`)
                .setColor(colors.default)
            interaction.reply({ embeds: [embed], ephemeral: true })
        }

        enable()

        let embed = new EmbedBuilder()
            .setTitle("Welcomer")
            .setDescription(`Welcomer byl aktivován.`)
            .setColor(colors.default)
        interaction.reply({ embeds: [embed], ephemeral: false })
    }
    if (command === "disable") {
        if (!isManager(interaction)) {
            let error = new EmbedBuilder()
                .setTitle("Chyba")
                .setDescription(`Potřebuješ mít oprávnění k tomuto příkazu!`)
                .setColor(colors.red)
            interaction.reply({ embeds: [error], ephemeral: true })
            return
        }

        if (!isEnabled()) {
            let embed = new EmbedBuilder()
                .setTitle("Welcomer")
                .setDescription(`Welcomer je již deaktivován.`)
                .setColor(colors.default)
            interaction.reply({ embeds: [embed], ephemeral: true })
        }

        disable()

        let embed = new EmbedBuilder()
            .setTitle("Welcomer")
            .setDescription(`Welcomer byl deaktivován.`)
            .setColor(colors.default)
        interaction.reply({ embeds: [embed], ephemeral: false })
    }
    if (command === "preview") {
        if (!isManager(interaction)) {
            let error = new EmbedBuilder()
                .setTitle("Chyba")
                .setDescription(`Potřebuješ mít oprávnění k tomuto příkazu!`)
                .setColor(colors.red)
            interaction.reply({ embeds: [error], ephemeral: true })
            return
        }

        const components = new ActionRowBuilder()

        if (welcomerConfigFile.get("disabled")) return

        welcomerConfigFile.get("buttons").forEach(button => {
            const customButton = new ButtonBuilder()
                .setLabel(button.buttonName)
                .setURL(button.buttonLink)
                .setStyle(ButtonStyle.Link)

            components.addComponents(customButton)
        })

        let embed = new EmbedBuilder()
            .setDescription(welcomerConfigFile.get("messageContent").replace("{username}", interaction.user.username).replace("\n", `\n`).replace("\\n", `\n`))
            .setColor(welcomerConfigFile.get("color"))
            .setImage(welcomerConfigFile.get("image"))
        interaction.reply({ embeds: [embed], components: [components] })
    }
}