const { EmbedBuilder, SlashCommandBuilder, ChannelType, ActionRowBuilder } = require("discord.js");
const { colors } = require("../managers/valuesManager");
const { buttons } = require("../managers/serverStatsManager");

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
                        { name: "Text", value: "text" },
                        { name: "Voice", value: "voice" },
                        { name: "Stage", value: "stage" }
                    )
            ))
    ))
    .addSubcommand(command => (
        command
            .setName("add-stat")
            .setDescription(`Nastaví nový kanál pro server stats`)
            .addRoleOption(option => (
                option
                    .setName("role")
                    .setDescription(`Role, kterou bot bude sledovat.`)
                    .setRequired(true)
            ))
            .addStringOption(option => (
                option
                    .setName("string")
                    .setDescription(`Název, který bude použit pro kanál.`)
                    .setRequired(true)
            ))
    ))

module.exports.other = {
    mustBeTrusted: true
}

module.exports.run = async (interaction) => {
    const subcommand = interaction.options.getSubcommand()
    if (subcommand === "setup") {
        const simpl = require("simpl.db")
        const serverStatsConfig = new simpl.Database({ dataFile: "./Database/server/ServerStatsConfig.json" })

        const type = interaction.options.getString("type")

        const channelTypes = {
            text: ChannelType.GuildText,
            voice: ChannelType.GuildVoice,
            stage: ChannelType.GuildStageVoice
        }

        const channels = [
            {
                gets: "allMembers",
                display: "All Members: <allMembers>"
            },
            {
                gets: "members",
                display: "Members: <members>",
            },
            {
                gets: "bots",
                display: "Bots: <bots>"
            }
        ]

        let embed = new EmbedBuilder()
            .setTitle("Server Stats")
            .setDescription([
                "Seznam kanálů:",
                `\`${channels.map(ch => `${ch.gets}`).join(", ")}\``,
                `\u200b`,
                "Pokud chceš přidat kanál, klikni na tlačítko níže."
            ].join("\n"))
            .setColor(colors.default)

        const finalType = channelTypes[type]

        const guildMembers = await interaction.guild.members.fetch()

        const guild = interaction.guild
        const category = await guild.channels.create({ name: "📊 SERVER STATS 📊", type: ChannelType.GuildCategory, position: 1 })
        const allMembers = await guild.channels.create({ name: `${channels[0].display.replace("<allMembers>", guildMembers.size)}`, type: finalType, parent: category })
        const members = await guild.channels.create({ name: `${channels[1].display.replace("<members>", guildMembers.filter(m => !m.user.bot).size)}`, type: finalType, parent: category })
        const bots = await guild.channels.create({ name: `${channels[2].display.replace("<bots>", guildMembers.filter(m => m.user.bot).size)}`, type: finalType, parent: category })

        serverStatsConfig.set("allMembers", allMembers.id)
        serverStatsConfig.set("members", members.id)
        serverStatsConfig.set("bots", bots.id)

        const row = new ActionRowBuilder()
            .addComponents(buttons.addButton())
        
        interaction.reply({ embeds: [embed], ephemeral: true, components: [row] })
    }
    if (subcommand === "add-stat") {
        const role = interaction.options.getRole("role")
        const string = interaction.options.getString("string")

        const roleMembers = role.members

        console.log(roleMembers)
    }
}