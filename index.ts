import { Client, Events, GatewayIntentBits } from "discord.js";

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, () => {
  console.log("Hello via Bun!");
});

client.login(process.env.DISCORD_TOKEN);
