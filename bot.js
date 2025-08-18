require("dotenv").config();
const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } = require("discord.js");

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// إعداد الأوامر
const commands = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("يرد عليك بـ Pong!"),
  new SlashCommandBuilder()
    .setName("gn")
    .setDescription("يقول لك Good night!")
].map(cmd => cmd.toJSON());

// تسجيل الأوامر
client.once("ready", async () => {
  console.log(`✅ البوت شغال باسم ${client.user.tag}`);

  const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

  try {
    console.log("🔄 جاري تسجيل الأوامر...");
    await rest.put(
      Routes.applicationGuildCommands(client.user.id, process.env.GUILD_ID),
      { body: commands }
    );
    console.log("✅ تم تسجيل الأوامر داخل السيرفر!");
  } catch (err) {
    console.error(err);
  }
});

// تفاعل مع الأوامر
client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    await interaction.reply("🏓 Pong!");
  } else if (interaction.commandName === "gn") {
    await interaction.reply("😴 Good night!");
  }
});

client.login(process.env.DISCORD_TOKEN);
