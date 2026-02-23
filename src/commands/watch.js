const { SlashCommandBuilder } = require('discord.js');
const { addWatch } = require('../db/database');

const data = new SlashCommandBuilder()
    .setName('watch')
    .setDescription('Get notified when someone starts playing a game!')
    .addUserOption(option =>
        option
        .setName('user')
        .setDescription('Who to watch')
        .setRequired(true)
    )
    .addStringOption(option =>
        option
        .setName('game')
        .setDescription('Game name, or * for any game!')
        .setRequired(true)
    );

async function execute(interaction) {
    const target = interaction.options.getUser('user');
    const game = interaction.options.getString('game');

    if (target.id == interaction.user.id){
        await interaction.reply({
            content: "You can't watch yourself!",
            ephemeral: true,
        });
        return;
    }

    if (target.bot) {
        await interaction.reply({
            content: "You can't watch a bot!",
            ephemeral: true,
        });
        return;
    }
    
    addWatch.run(interaction.user.id, target.id, game);

    const gameText = game === '*' ? 'any game' : game;
    await interaction.reply({
        content: `Watching **${target.username}** for **${gameText}**` ,
        ephemeral: true,
    });
}

module.exports = { data, execute };