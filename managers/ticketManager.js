const simpl = require("simpl.db")
const moment = require("moment")

const { tickets } = require("./configManager")
const { channelIds } = require("./valuesManager")
const { ButtonStyle, ButtonBuilder } = require("discord.js")
const { rm, readFile } = require("fs")
const { getUser } = require("./userManager")

module.exports = {
    extendCounter: () => {
        const oldTicketCount = tickets.get("ticketCount") || 0
        const newTicketCount = Math.floor(oldTicketCount + 1)
        tickets.set("ticketCount", newTicketCount)
        return newTicketCount
    },
    isTicketBlacklisted: (interaction) => {
        const ticketBlacklist = getUser(interaction.user).get("ticketBlacklisted")

        return ticketBlacklist.valid
    },
    blackListMember: (interaction, duvod, user) => {
        const ticketBlacklist = { valid: true, reason: duvod, by: interaction.user.id, since: moment().format("DD/MM/YYYY HH:mm:ss") }

        getUser(user).set("ticketBlacklisted", ticketBlacklist)
    },
    getBlacklistInfo: (user) => {
        const ticketBlacklist = getUser(user).get("ticketBlacklisted")

        return {
            reason: ticketBlacklist.reason,
            by: ticketBlacklist.by,
            since: ticketBlacklist.since
        }
    },
    whiteListMember: (user) => {
        const ticketBlacklist = { valid: false, reason: "", by: "", since: "" }

        getUser(user).set("ticketBlacklisted", ticketBlacklist)
    },
    addMember: (interaction, member) => {
        const ticket = new simpl.Database({ dataFile: "./database/tickets/" + interaction.channel.id + ".json" })
        const members = []

        ticket.get("members").forEach(m => {
            members.push(m)
        })
        members.push(member.id)
        ticket.set("members", members)
        interaction.channel.permissionOverwrites.edit(member.id, { ViewChannel: true, SendMessages: true, ReadMessageHistory: true, AttachFiles: true, AddReactions: true })
    },
    removeMember: (interaction, member) => {
        const ticket = new simpl.Database({ dataFile: "./database/tickets/" + interaction.channel.id + ".json" })

        ticket.set("members", ticket.get("members").filter(memberId => memberId !== member.id))
        interaction.channel.permissionOverwrites.edit(member.id, { ViewChannel: false, SendMessages: false, ReadMessageHistory: false, AttachFiles: false, AddReactions: false })
    },
    ticketInfo: (interaction) => {
        const ticket = new simpl.Database({ dataFile: "./database/tickets/" + interaction.channel.id + ".json" })

        const categories = {
            "developer": "Developer",
            "podpora": "Podpora",
            "vipTebex": "VIP Tebex",
            "stiznostNaAT": "Stížnost",
            "frakce": "Frakce",
            "reporty": "Reporty",
            "unban": "Unban"
        }

        return {
            creator: `<@${ticket.get("creator")}>`,
            createdAt: ticket.get("createdAt"),
            category: categories[ticket.get("category")],
            members: ticket.get("members")
        }
    },
    create: (channelId, interaction) => {
        const ticket = new simpl.Database({ dataFile: "./database/tickets/" + channelId + ".json" })
        ticket.set("createdAt", moment(Date.now()).format("DD/MM/YYYY HH:mm:ss"))
        ticket.set("category", interaction.values[0])
        ticket.set("members", [interaction.user.id])
        ticket.set("creator", interaction.user.id)
        ticket.set("isClosed", false)
    },
    closeTicket: (interaction) => {
        const ticket = new simpl.Database({ dataFile: "./database/tickets/" + interaction.channel.id + ".json" })

        ticket.get("members").forEach(memberId => {
            interaction.channel.permissionOverwrites.edit(memberId, { ViewChannel: false }).catch(e => {
                if(e) {
                    return
                }
            })
            interaction.channel.setParent(tickets.get("closedTickets"))
        })
        ticket.set("isClosed", true)
    },
    open: (interaction) => {
        const ticket = new simpl.Database({ dataFile: "./database/tickets/" + interaction.channel.id + ".json" })
        ticket.get("members").forEach(memberId => {
            interaction.channel.permissionOverwrites.edit(memberId, { ViewChannel: true }).catch(e => {
                if(e) {
                    return
                }
            })
            interaction.channel.setParent(channelIds[ticket.get("category")])
        })
        ticket.set("isClosed", false)
    },
    isClosed: (interaction) => {
        const ticket = new simpl.Database({ dataFile: "./database/tickets/" + interaction.channel.id + ".json" })
        return ticket.get("isClosed")
    },
    isManager: (interaction) => {
        if (interaction.member.roles.cache.has("1202343440474718208")
        || interaction.member.roles.cache.has("1202344327712346183")
        || interaction.member.roles.cache.has("1202336846445826069")
        || interaction.member.roles.cache.has("1201515185731543171")
        || interaction.member.roles.cache.has("1201593028582846545")
        || interaction.member.roles.cache.has("1201468271283683339")
        || interaction.member.roles.cache.has("1201514302029434900")
        || interaction.member.roles.cache.has("1202336846445826069")) {
            return true
        } else {
            return false
        }
    },
    isTicket: (interaction) => {
        readFile("./Database/Tickets/" + interaction.channel.id + ".json", (err, data) => {
            if(err) return false
            if(data) return true
        })
    },
    deleteTicket: (interaction) => {
        setTimeout(() => {
            rm(`./Database/Tickets/` + interaction.channel.id + ".json", { recursive: true, force: true }, (err) => {
                if(err) return
            })
            interaction.channel.delete({ reason: `@${interaction.user.username} požádal o smazání ticketu.` })
        }, 5000)
    },
    buttons: {
        closeButton: () => {
            const button = new ButtonBuilder()
                .setLabel("Zavřít ticket")
                .setEmoji("🔒")
                .setCustomId("ticketClose")
                .setStyle(ButtonStyle.Danger)
            return button
        },
        deleteButton: () => {
            const button = new ButtonBuilder()
                .setLabel("Smazat Ticket")
                .setEmoji("🗑")
                .setCustomId("ticketDelete")
                .setStyle(ButtonStyle.Danger)
            return button
        },
        transcriptButton: () => {
            const button = new ButtonBuilder()
                .setLabel("Vytvořit Transcript")
                .setEmoji("📝")
                .setCustomId("ticketTranscript")
                .setStyle(ButtonStyle.Primary)
            return button
        }
    }
}