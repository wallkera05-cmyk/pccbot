const { Client, GatewayIntentBits, ActivityType } = require("discord.js");

const client = new Client({ intents:[GatewayIntentBits.Guilds] });

client.once("ready", () => {
  console.log(`✅ ${client.user.tag} está online!`);
  client.user.setPresence({
    activities:[{name:"PCC | Recrutamento", type:ActivityType.Watching}],
    status:"online"
  });
});

client.login(process.env.TOKEN);
