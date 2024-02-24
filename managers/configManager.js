const simpl = require("simpl.db")

const configFile = new simpl.Database({ dataFile: "./database/server/Config.json" })
const ticketsConfigFile = new simpl.Database({ dataFile: "./database/server/TicketsConfig.json" })
const welcomerConfigFile = new simpl.Database({ dataFile: "./database/server/WelcomerConfig.json" })
const serverStatsConfig = new simpl.Database({ dataFile: "./database/server/ServerStatsConfig.json" })

module.exports = {
    config: configFile,
    tickets: ticketsConfigFile,
    welcomerConfigFile: welcomerConfigFile,
    serverStatsConfig: serverStatsConfig
}