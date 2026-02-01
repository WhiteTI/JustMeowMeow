import { REST, Routes } from "discord.js";

const command = {
  name: "gif",
  description: "Sends a random Ju Fufu gif 😺!",
};
const rest = new REST().setToken(process.env.DISCORD_TOKEN!);
(async () => {
  try {
    console.log(`Started refreshing ${command.name} application (/) command.`);

    const data = await rest.put(
      Routes.applicationGuildCommands(
        process.env.CLIENT_ID!,
        process.env.GUILD_ID!,
      ),
      { body: [command] },
    );
    console.log(`Successfully reloaded application (/) command.`);
  } catch (e: any) {
    console.error(e);
  }
})();
