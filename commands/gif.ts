import {
  SlashCommandBuilder,
  type ChatInputCommandInteraction,
} from "discord.js";

const gifs = [
  "https://tenor.com/view/zzz-ju-fufu-spinning-gif-16532348714103643943",
  "https://tenor.com/view/ju-fufu-zzz-benny7th-jufufu-zenless-zone-zero-gif-6342676387254801077",
  "https://tenor.com/view/ju-fufu-zenless-zone-zero-zzz-zzz-ju-fufu-cat-gif-1708502937826995503",
  "https://tenor.com/view/ju-fufu-zzz-ju-fufu-zzz-zenless-zone-zero-uiia-gif-3297546310437794659",
  "https://tenor.com/view/ju-fufu-цзюй-фуфу-дзюй-фуфу-zzz-zenless-zone-zero-gif-12380664741133395439",
  "https://tenor.com/view/цзюй-фуфу-дзюй-фуфу-ззз-ju-fufu-zzz-gif-1604705810506579338",
  "https://tenor.com/view/ju-fufu-zzz-zenless-zone-zero-zzzero-jumping-gif-4646069827538366486",
  "https://tenor.com/view/ju-fufu-zzz-zenless-zone-zero-cute-cutie-gif-15003360946442283483",
  "https://tenor.com/view/ju-fufu-zzz-zenless-zone-zero-zzzero-sad-gif-12385730012009886606",
  "https://tenor.com/view/kkomdastro-zenless-zone-zero-zzz-ju-fufu-fufu-gif-1127810603388793843",
  "https://tenor.com/view/ju-fufu-zzz-zenless-zone-zero-цзюй-фуфу-ззз-gif-11076919952577745530",
];

function getRandomInt(min: number, max: number) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const data = new SlashCommandBuilder()
  .setName("gif")
  .setDescription("Sends a random Ju Fufu gif 😺!");

export async function execute(interaction: ChatInputCommandInteraction) {
  const randInt = getRandomInt(0, gifs.length - 1);

  if (gifs[randInt]) {
    await interaction.reply(gifs[randInt]);
  }
}
