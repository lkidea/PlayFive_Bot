// ============================================================================
// Dedicated Table Waiting Notifications (16 combinations + fallback)
// ============================================================================
// Tip for turning off a specific alert later:
// - In an EARLY handler:
//     return false;  -> skips BOTH early and 2nd notif (no cooldown triggered)
//     return true;   -> skips ONLY the early message; 2nd notif will STILL fire
// - In a SECOND handler:
//     return false;  -> skips the 2nd notif (and won't count toward brute cooldown)
// ============================================================================
/*
// Skip ONLY early (Stage 2 still fires; cooldown only starts if Stage 2 sends):
return 'silent';

// Skip BOTH early and Stage 2 (cleanly, with no [WARN] log in Render):
return 'skip';

// Skip ONLY Stage 2 (put this inside the _second handler):
return 'skip'; // or return false; (both work because Stage 2 checks `sent === true`)
*/



export function createTableNotifiers({
  CONFIG,
  state,
  sendDiscordWebhook,
  escapeDiscordMd,
}) {
  function getGameCategory(gameType) {
    switch (gameType) {
      case 11: // Piškvorky - klasika
        return 'klasika';
      case 12: // Piškvorky - swap2
        return 'gomoku';
      case 22: // Renju - Soosyrv-8
      case 23: // Renju - Taraguchi
      case 21: // Renju - swap2
        return 'renju';
      case 41: // Teaching
        return 'teaching';
      default:
        return 'other'; // Fallback (e.g., 31 = Pente)
    }
  }

  function isGuestNick(nick) {
    return String(nick || '').toLowerCase().startsWith('guest');
  }

  function buildVars(table, waitedSeconds) {
    return {
      table,
      safeNick: escapeDiscordMd(table.soloNick),
      ratedLabel: table.isRated ? '🔴 Rated 🔴' : '🟢 Friendly 🟢',
      hernaLink: `${state.activeOrigin}/cz/herna`,
      waitedSeconds,
      waitedMin: Math.floor(waitedSeconds / 60),
    };
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////
  // 1. KLASIKA (gameType 11)
  ////////////////////////////////////////////////////////////////////////////////////////////////////

  // --- KLASIKA | NOT GUEST (Registered) | EARLY NOTIF (1st) ---
  async function klasika_registered_early({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return sendDiscordWebhook(CONFIG.webhookTableEarly, {
      roleId: CONFIG.tableEarlyPingRoleId,
      embeds: [
        {
          title: 'Somebody is waiting!',
          color: 0xffff70,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n- **TIME+FISCHER:**⠀ ${table.timeControl}\n- **MODE:**⠀ ${ratedLabel}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  // --- KLASIKA | NOT GUEST (Registered) | SECOND NOTIF (2nd / Ping) ---
  async function klasika_registered_second({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return sendDiscordWebhook(CONFIG.webhookTable, {
      roleId: CONFIG.tablePingRoleId,
      embeds: [
        {
          title: 'Somebody is waiting desperately!',
          color: 0xffff00,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n- **TIME+FISCHER:**⠀ ${table.timeControl}\n- **MODE:**⠀ ${ratedLabel}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  // --- KLASIKA | GUEST | EARLY NOTIF (1st) ---
  async function klasika_guest_early({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return "skip";
    return sendDiscordWebhook(CONFIG.webhookTableEarly, {
      roleId: CONFIG.tableEarlyPingRoleId,
      embeds: [
        {
          title: 'Somebody is waiting!',
          color: 0xffff70,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n- **TIME+FISCHER:**⠀ ${table.timeControl}\n- **MODE:**⠀ ${ratedLabel}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  // --- KLASIKA | GUEST | SECOND NOTIF (2nd / Ping) ---
  async function klasika_guest_second({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return "skip";
    return sendDiscordWebhook(CONFIG.webhookTable, {
      roleId: CONFIG.tablePingRoleId,
      embeds: [
        {
          title: 'Somebody is waiting desperately!',
          color: 0xffff00,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n- **TIME+FISCHER:**⠀ ${table.timeControl}\n- **MODE:**⠀ ${ratedLabel}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////
  // 2. GOMOKU (gameType 12)
  ////////////////////////////////////////////////////////////////////////////////////////////////////

  // --- GOMOKU | NOT GUEST (Registered) | EARLY NOTIF (1st) ---
  async function gomoku_registered_early({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return sendDiscordWebhook(CONFIG.webhookTableEarly, {
      roleId: CONFIG.tableEarlyPingRoleId,
      embeds: [
        {
          title: 'Somebody is waiting!',
          color: 0x5a4aff,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n- **TIME+FISCHER:**⠀ ${table.timeControl}\n- **MODE:**⠀ ${ratedLabel}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  // --- GOMOKU | NOT GUEST (Registered) | SECOND NOTIF (2nd / Ping) ---
  async function gomoku_registered_second({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return sendDiscordWebhook(CONFIG.webhookTable, {
      roleId: CONFIG.tablePingRoleId,
      embeds: [
        {
          title: 'Somebody is waiting desperately!',
          color: 0x1000b8,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n- **TIME+FISCHER:**⠀ ${table.timeControl}\n- **MODE:**⠀ ${ratedLabel}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  // --- GOMOKU | GUEST | EARLY NOTIF (1st) ---
  async function gomoku_guest_early({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return sendDiscordWebhook(CONFIG.webhookTableEarly, {
      roleId: CONFIG.tableEarlyPingRoleId,
      embeds: [
        {
          title: 'Somebody is waiting!',
          color: 0x5a4aff,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n- **TIME+FISCHER:**⠀ ${table.timeControl}\n- **MODE:**⠀ ${ratedLabel}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  // --- GOMOKU | GUEST | SECOND NOTIF (2nd / Ping) ---
  async function gomoku_guest_second({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return sendDiscordWebhook(CONFIG.webhookTable, {
      roleId: CONFIG.tablePingRoleId,
      embeds: [
        {
          title: 'Somebody is waiting desperately!',
          color: 0x1000b8,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n- **TIME+FISCHER:**⠀ ${table.timeControl}\n- **MODE:**⠀ ${ratedLabel}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////
  // 3. RENJU (gameType 22, 23, 21)
  ////////////////////////////////////////////////////////////////////////////////////////////////////

  // --- RENJU | NOT GUEST (Registered) | EARLY NOTIF (1st) ---
  async function renju_registered_early({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return sendDiscordWebhook(CONFIG.webhookTableEarly, {
      roleId: CONFIG.tableEarlyPingRoleId,
      embeds: [
        {
          title: 'Somebody is waiting!',
          color: 0xffff70,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n- **TIME+FISCHER:**⠀ ${table.timeControl}\n- **MODE:**⠀ ${ratedLabel}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  // --- RENJU | NOT GUEST (Registered) | SECOND NOTIF (2nd / Ping) ---
  async function renju_registered_second({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return sendDiscordWebhook(CONFIG.webhookTable, {
      roleId: CONFIG.tablePingRoleId,
      embeds: [
        {
          title: 'Somebody is waiting desperately!',
          color: 0xffff00,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n- **TIME+FISCHER:**⠀ ${table.timeControl}\n- **MODE:**⠀ ${ratedLabel}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  // --- RENJU | GUEST | EARLY NOTIF (1st) ---
  async function renju_guest_early({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return "skip";
    return sendDiscordWebhook(CONFIG.webhookTableEarly, {
      roleId: CONFIG.tableEarlyPingRoleId,
      embeds: [
        {
          title: 'Somebody is waiting!',
          color: 0xffff70,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n- **TIME+FISCHER:**⠀ ${table.timeControl}\n- **MODE:**⠀ ${ratedLabel}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  // --- RENJU | GUEST | SECOND NOTIF (2nd / Ping) ---
  async function renju_guest_second({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return "skip";
    return sendDiscordWebhook(CONFIG.webhookTable, {
      roleId: CONFIG.tablePingRoleId,
      embeds: [
        {
          title: 'Somebody is waiting desperately!',
          color: 0xffff00,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n- **TIME+FISCHER:**⠀ ${table.timeControl}\n- **MODE:**⠀ ${ratedLabel}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////
  // 4. TEACHING (gameType 41)
  ////////////////////////////////////////////////////////////////////////////////////////////////////

  // --- TEACHING | NOT GUEST (Registered) | EARLY NOTIF (1st) ---
  async function teaching_registered_early({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return sendDiscordWebhook(CONFIG.webhookTableEarly, {
      roleId: CONFIG.tableEarlyPingRoleId,
      embeds: [
        {
          title: 'Somebody is teaching!',
          color: 0x00e30b,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  // --- TEACHING | NOT GUEST (Registered) | SECOND NOTIF (2nd / Ping) ---
  async function teaching_registered_second({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return "skip";
    return sendDiscordWebhook(CONFIG.webhookTable, {
      roleId: CONFIG.tablePingRoleId,
      embeds: [
        {
          title: 'Somebody is teaching!',
          color: 0x00e30b,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  // --- TEACHING | GUEST | EARLY NOTIF (1st) ---
  async function teaching_guest_early({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return sendDiscordWebhook(CONFIG.webhookTableEarly, {
      roleId: CONFIG.tableEarlyPingRoleId,
      embeds: [
        {
          title: 'Somebody is teaching!',
          color: 0x00e30b,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  // --- TEACHING | GUEST | SECOND NOTIF (2nd / Ping) ---
  async function teaching_guest_second({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return "skip";
    return sendDiscordWebhook(CONFIG.webhookTable, {
      roleId: CONFIG.tablePingRoleId,
      embeds: [
        {
          title: 'Somebody is teaching!',
          color: 0x00e30b,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////
  // FALLBACK (e.g. Pente = 31 or any future Playfive gameType)
  ////////////////////////////////////////////////////////////////////////////////////////////////////

  async function other_early({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return sendDiscordWebhook(CONFIG.webhookTableEarly, {
      roleId: CONFIG.tableEarlyPingRoleId,
      embeds: [
        {
          title: 'Somebody is waiting!',
          color: 0xf200f2,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n- **TIME+FISCHER:**⠀ ${table.timeControl}\n- **MODE:**⠀ ${ratedLabel}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  async function other_second({ table, safeNick, ratedLabel, hernaLink, waitedSeconds, waitedMin }) {
    return sendDiscordWebhook(CONFIG.webhookTable, {
      roleId: CONFIG.tablePingRoleId,
      embeds: [
        {
          title: 'Somebody is waiting desperately!',
          color: 0xf200f2,
          description: `- **WHO:**⠀ ${safeNick}\n- **GAME TYPE:**⠀ ${table.gamestyle}\n- **TIME+FISCHER:**⠀ ${table.timeControl}\n- **MODE:**⠀ ${ratedLabel}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////
  // ROUTER (dispatches each table alert to the matching handler above)
  ////////////////////////////////////////////////////////////////////////////////////////////////////

  const HANDLERS = {
    klasika_registered_early,
    klasika_registered_second,
    klasika_guest_early,
    klasika_guest_second,

    gomoku_registered_early,
    gomoku_registered_second,
    gomoku_guest_early,
    gomoku_guest_second,

    renju_registered_early,
    renju_registered_second,
    renju_guest_early,
    renju_guest_second,

    teaching_registered_early,
    teaching_registered_second,
    teaching_guest_early,
    teaching_guest_second,
  };

  async function notifyEarlyWaitingTable(table, waitedSeconds) {
    const vars = buildVars(table, waitedSeconds);
    const category = getGameCategory(table.gameType);
    const userType = isGuestNick(table.soloNick) ? 'guest' : 'registered';
    const routeKey = `${category}_${userType}_early`;

    console.log(
      `[ALERT:TABLE:FIRST] [${routeKey}] #${table.id} | ${table.soloNick} | ${table.gamestyle} | ${table.timeControl} | ${vars.ratedLabel} (${waitedSeconds}s)`
    );

    const handler = HANDLERS[routeKey] || other_early;
    return handler(vars);
  }

  async function notifyWaitingTable(table, waitedSeconds) {
    const vars = buildVars(table, waitedSeconds);
    const category = getGameCategory(table.gameType);
    const userType = isGuestNick(table.soloNick) ? 'guest' : 'registered';
    const routeKey = `${category}_${userType}_second`;

    console.log(
      `[ALERT:TABLE:PING] [${routeKey}] #${table.id} | ${table.soloNick} | ${table.gamestyle} | ${table.timeControl} | ${vars.ratedLabel} (${waitedSeconds}s)`
    );

    const handler = HANDLERS[routeKey] || other_second;
    return handler(vars);
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////
  // CHAT REQUEST NOTIFICATION
  /*
  The 'silent' / 'skip' return values only apply to the 16 table-waiting handlers.
  If you ever want to temporarily mute notifyChatTrigger, notifyCrowdThreshold, or notifyCrowdEnded
  just put return false;
  at the top of that function—crowd mode will still quietly pause table alerts
  while Herna is busy without posting to Discord.
  */
  ////////////////////////////////////////////////////////////////////////////////////////////////////

  async function notifyChatTrigger(nick, text) {
    const hernaLink = `${state.activeOrigin}/cz/herna`;
    const pragueTime = new Date().toLocaleTimeString('cs-CZ', {
      timeZone: 'Europe/Prague',
      hour: '2-digit',
      minute: '2-digit',
    });

    const safeNick = escapeDiscordMd(nick);
    const safeText = escapeDiscordMd(text.slice(0, 500));

    console.log(`[ALERT:CHAT] ${nick}: ${text}`);
    return sendDiscordWebhook(CONFIG.webhookChat, {
      roleId: CONFIG.chatPingRoleId,
      embeds: [
        {
          //pragueTime
          title: 'Somebody wants you to wake up!',
          description: `- **WHO:**⠀ ${safeNick}\n- **MESSAGE:**⠀ ${safeText}\n⠀\n-# [Join Gameroom](${hernaLink})`,
          color: 0xE50000,
        },
      ],
    });
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////
  // CROWD NOTIFICATIONS (Threshold reached & PlayFive quiet again)
  ////////////////////////////////////////////////////////////////////////////////////////////////////

  async function notifyCrowdThreshold(threshold, currentCount) {
    const hernaLink = `${state.activeOrigin}/cz/herna`;

    console.log(
      `[ALERT:CROWD:UP] Threshold ${threshold}+ reached (${currentCount} active players online).`
    );

    return sendDiscordWebhook(CONFIG.webhookCrowd, {
      roleId: CONFIG.crowdPingRoleId,
      embeds: [
        {
          color: 0xFFFFFE,
          description: `# ${threshold} or more players online!\n⠀\nThere are currently **${currentCount}** players on PlayFive!\nGo and check it out!\n \n> -# Table seat alerts are paused while Herna is busy.\n \n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  async function notifyCrowdEnded(peakOnline, currentCount) {
    const hernaLink = `${state.activeOrigin}/cz/herna`;
    const minThreshold = CONFIG.crowdThresholds[0];

    console.log(
      `[ALERT:CROWD:END] Dropped below ${minThreshold} (${currentCount} online). Peak reached: ${peakOnline}.`
    );

    return sendDiscordWebhook(CONFIG.webhookCrowd, {
      roleId: '', // No ping when activity dies down
      embeds: [
        {
          color: 1,
          // currentCount
          description: `# PlayFive is quiet again!\n⠀\nOnline players count dropped below ${minThreshold}.\n \n> -# Table seat tracking is now active again.\n \n**MAX PLAYERS ONLINE AT THE SAME TIME:**⠀ ${peakOnline}\n⠀\n-# [Join Gameroom](${hernaLink})`,
        },
      ],
    });
  }

  return {
    notifyChatTrigger,
    notifyEarlyWaitingTable,
    notifyWaitingTable,
    notifyCrowdThreshold,
    notifyCrowdEnded,
  };
}
