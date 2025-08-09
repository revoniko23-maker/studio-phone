module.exports = (client) => {
  const PATREON_ROLE_IDS = [
    '1394061863494619258',
    '1394077005133385739',
    '1394085289617784872',
    '1394085440969117796',
    '1394086232425762918'
  ];

  // ID du salon où envoyer les logs
  const LOG_CHANNEL_ID = '1403510437269606441';

  client.on('guildMemberAdd', async (member) => {
    if (!member.user.verified) {
      for (const roleId of PATREON_ROLE_IDS) {
        if (member.roles.cache.has(roleId)) {
          const role = member.guild.roles.cache.get(roleId);
          if (role) {
            await member.roles.remove(role).catch(console.error);
          }
        }
      }

      const logChannel = member.guild.channels.cache.get(LOG_CHANNEL_ID);
      if (logChannel) {
        logChannel.send(`⚠️ ${member.user.tag} did not check his phone. Patreon roles removed.`);
      }

      member.send('You must verify your Discord phone number to keep your Patreon roles.');
    }
  });

  client.on('guildMemberUpdate', async (oldMember, newMember) => {
    if (!oldMember.user.verified && newMember.user.verified) {
      for (const roleId of PATREON_ROLE_IDS) {
        if (!newMember.roles.cache.has(roleId)) {
          const role = newMember.guild.roles.cache.get(roleId);
          if (role) {
            await newMember.roles.add(role).catch(console.error);
          }
        }
      }

      const logChannel = newMember.guild.channels.cache.get(LOG_CHANNEL_ID);
      if (logChannel) {
        logChannel.send(`✅ ${newMember.user.tag} checked his phone. Patreon roles awarded.`);
      }

      newMember.send('Thanks for verifying your number! Your Patreon roles have been awarded..');
    }
  });
};

