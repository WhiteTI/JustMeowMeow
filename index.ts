import { Client, Events, GatewayIntentBits, MessageFlags } from "discord.js";
import * as gif from "./commands/gif";

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Ready! Logged in as ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName !== gif.data.name) {
    console.error(`No command matching ${interaction.commandName} was found.`);
    return;
  }

  try {
    await gif.execute(interaction);
  } catch (err: any) {
    console.error(err);
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({
        content: "Ошибка при отправке gif ≧ ﹏ ≦",
        flags: MessageFlags.Ephemeral,
      });
    } else {
      await interaction.reply({
        content: "Ошибка при отправке gif ≧ ﹏ ≦",
        flags: MessageFlags.Ephemeral,
      });
    }
  }
});

client.login(process.env.DISCORD_TOKEN);
