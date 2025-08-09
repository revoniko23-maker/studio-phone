const { Client, GatewayIntentBits } = require('discord.js'); 

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// Importer le module de vérification (le fichier verification.js)
require('./verification')(client);

// Connexion avec le token depuis la variable d'environnement
client.login(process.env.TOKEN);

