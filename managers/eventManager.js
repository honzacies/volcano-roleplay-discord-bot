const { readdirSync } = require("fs")

module.exports.loadEvents = () => {
    const events = readdirSync("./events/")

    for(const event of events) {
        const { client } = require("..")
        const file = require("../events/" + event)
        file.loadEvent(client)
        console.log(`[Event] Načten event - ${event}`)
    }
}