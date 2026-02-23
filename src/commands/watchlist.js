const { SlashCommandBuilder } = require('discord.js');
const { getWatchesForUser } = require('../db/database');

const data = new SlashCommandBuilder()
    .setName('watchlist')
    .setDescription('See all your current watches!');

async function execute(interaction) {
    const watches = getWatchesForUser.all(interaction.user.id);

    if (watches.length === 0) {
        await interaction.reply({
            content: "You don't have any watches set up. use /watch to add one!",
            ephemeral: true,
        });
        return;
    }

    const lines = watchesm.map(q => {
        const gameText = w.game_name === '*' ? 'any game' : w.game_name;
        return `<@#{w.target_id}> - **${gameText}**`;
    });
    
    await interaction.reply({
        content: `Your watches:**\n${lines.join('\n')}`,
        ephemeral: true,
    });
}

module.exports = ( data, execute );