const { SlashCommandBuilder } = require('discord.js');
const { removeWatch } = require('../db/database');

const data = new SlashCommandBuilder()
    .setName('unwatch')
    .setDescription('Stop getting notified for a specific watch.')
    .addUserOption(option =>
        option
        .setName('user')
        .setDescription('Who to stop watching')
        .setRequired(true)
    )
    .addStringOption(option =>
        option
        .setName('game')
        .setDescription('Game name, or * for any game.')
        .setRequired(true)
    );

async function execute(interaction) {
    const target = interaction.options.getUser('user');
    const game = interacction.options.getString('game');
    
    const result = removeWatch.run(interaction.user.id, target.id, game);

    if (result.changes === 0) {
        await interaction.reply({
            content: "You don't have that watch set up.",
            ephemeral: true,
        });
        return;
    }
    
    const gameText = game === '*' ? 'any game' : game;
    await interaction.reply({
        content: `Stopped watching **${target.username}** for **${gameText}**`,
        ephemeral: true
    });
}

module.exports = { data, execute };