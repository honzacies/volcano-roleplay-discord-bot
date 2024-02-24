const { tickets } = require("./configManager");

module.exports = {
    colors: {
        default: "#fcba03",
        red: "#ff0000",
        blue: "#009BFF",
        yellow: "#F0FF00"
    },
    tickets: {
        categories: {
            "developer": "Developer",
            "podpora": "Podpora",
            "vipTebex": "VIP Tebex",
            "stiznostNaAT": "Stížnost",
            "frakce": "Frakce",
            "reporty": "Reporty",
            "unban": "Unban"
        },
        ticketNames: {
            "developer": "dev",
            "podpora": "supp",
            "vipTebex": "vip",
            "stiznostNaAT": "stiznost",
            "frakce": "frakce",
            "reporty": "rep",
            "unban": "unban"
        },
        channelIds: {
            "developer": tickets.get("developerTickets"),
            "podpora": tickets.get("podporaTickets"),
            "vipTebex": tickets.get("vipTickets"),
            "stiznostNaAT": tickets.get("stiznostTickets"),
            "frakce": tickets.get("frakceTickets"),
            "reporty": tickets.get("reportyTickets"),
            "unban": tickets.get("unbanTickets")
        },
        ticketDescriptions: {
            "developer": [
                "**Děkujeme** za vytvoření vývojového ticketu! Nyní se podíváme na tvůj problém nebo dotaz co nejdříve.",
                "\u200b",
                "Prosíme, buďte trpěliví, naši **VÝVOJÁŘI** se brzy podívají na tvůj požadavek a pokusí se ho co nejlépe vyřešit.",
                "\u200b",
                "Pokud máš nějaké další informace, které by mohly pomoci s vyřešením tvého problému, nebo pokud máš nějaké další otázky ohledně vývoje našeho projektu, neváhej nás informovat v tomhle **TICKETU**.",
                "\u200b",
                "**Děkujeme za tvůj zájem o naše vývojářské prostředí a za tvojí pomoc při vylepšování našich služeb!**"
            ].join("\n"),
            "podpora": [
                "**Děkujeme** za založení ticketu! Nyní můžeš očekávat, že na tvůj požadavek bude co nejdříve odpovězeno. Prosím, počkej chvíli, naši členové se na tvůj problém nebo otázku **brzy** podívají.",
                "\u200b",
                "*Pokud máš nějaké další informace, které by mohly pomoct s vyřešením tvého problému, nebo pokud máš nějaké dotazy, neváhej to sem napsat a informovat nás.*",
                "\u200b",
                "**Děkujeme, že jsi součástí naší komunity!**"
            ].join("\n"),
            "vipTebex": [
                "S radostí tě **vítáme** a děkujeme ti za tvojí podporu v podobě **VIP** členství na našem serveru. Tvá zpětná vazba je pro nás nesmírně důležitá, ať už je pozitivní nebo negativní, a my jsme zde, abychom ti poskytli ty nejlepší zážitky.",
                "\u200b",
                "- Pokud se jednalo o problém s koupi nebo podobně, napiš to do tohoto ticketu."
            ].join("\n"),
            "stiznostNaAT": [
                "**Vítáme** tě a děkujeme za to, že ses rozhodl/a podělit se nám s tvojí stížností ohledně našeho admin týmu. Tvá zpětná vazba je pro nás velmi cenná a pomáhá nám lépe porozumět tvým zkušenostem a zlepšit naše služby.",
                "\u200b",
                "Je mi líto, že jsi měl/a negativní zkušenost, která vedla k vytvoření této stížnosti. Prosím, věř, že tvé obavy budou pečlivě zkoumány, a budeme se snažit najít vhodné řešení. Samozřejmě buď trpělivý/á, náš **Head Of Staff** se ti ozve hned, jak to bude možné."
            ].join("\n"),
            "frakce": [
                "**Děkujeme** za tvůj zájem o vytvoření frakce na našem serveru. Jsme nadšení, že chceš přispět k rozmanitosti a zábavě v **VOLCANO** komunitě.",
                "\u200b",
                "Prosím, sděl nám více informací o tvojí zamýšlené frakci. Zajímá nás, jaká je její koncepce, cíle a jak by mohla přispět k našemu hernímu prostředí. Jakmile obdržíme podrobnosti, budeme pracovat na zřízení frakce a poskytneme ti veškerou potřebnou podporu.",
                "\u200b",
                "**Těšíme se na spolupráci s tebou a na tvojí novou frakci!**",
            ].join("\n"),
            "reporty": [
                "**Děkujeme**, že jsi nás kontaktoval/a ohledně hráče ve hře. Tvé podněty a reporty jsou pro nás důležité, abychom udržovali pozitivní a bezpečné herní prostředí pro všechny hráče.",
                "\u200b",
                "*Prosím, napiš nám co nejvíce informací o situaci, která tě vedla k vytvoření tohoto reportu. Každý detail, který nám poskytneš, nám pomůže lépe porozumět situaci a přijmout vhodná opatření.*",
                "\u200b",
                "**Tvoje spolupráce je klíčová pro zajištění férové a zábavné hry pro všechny naše hráče.**"
            ].join("\n"),
            "unban": [
                "**Děkujeme**, že jsi se obrátil/a na nás ohledně žádosti o unban. Rádi bychom ti pomohli vyřešit tuto situaci co nejdříve.",
                "\u200b",
                "Prosím, dej nám vědět, co se stalo a proč si myslíš, že bys měl/a být unbannut/a. Chceme porozumět tvému pohledu na věc a najít nejlepší možné řešení. Rozepíš se, pošli screenshot banu a vyčkej na vyjadření **ADMIN TEAMU**."
            ].join("\n")
        }
    },
}