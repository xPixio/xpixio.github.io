const widget = document.querySelector('.discord-widget');
const presenceLabel = widget.querySelector('.discord-presence');
const discordId = new URL(widget.href).pathname.split('/').pop();
const statusLabels = new Map([
  ['online', 'Dostępny'],
  ['idle', 'Zaraz wracam'],
  ['dnd', 'Nie przeszkadzać'],
  ['offline', 'Offline']
]);

const initialRetryDelay = 5000;
const maxRetryDelay = 60000;
let retryDelay = initialRetryDelay;
let retryTimer;
let connection;

function showPresence(status) {
  const label = statusLabels.get(status);
  presenceLabel.textContent = label ?? '';
  presenceLabel.hidden = !label;

  if (label) widget.dataset.discordStatus = status;
  else delete widget.dataset.discordStatus;
}

function connectPresence() {
  clearTimeout(retryTimer);
  if (document.hidden || connection) return;

  const socket = new WebSocket('wss://api.lanyard.rest/socket');
  connection = socket;
  const handshake = setTimeout(() => socket.close(), 10000);
  let heartbeat;

  socket.addEventListener('message', event => {
    let message;
    try {
      message = JSON.parse(event.data);
    } catch {
      return;
    }

    if (!message || socket.readyState !== WebSocket.OPEN) return;
    const { op, t, d } = message;

    if (op === 1 && Number.isFinite(d?.heartbeat_interval) && d.heartbeat_interval > 0) {
      socket.send(JSON.stringify({ op: 2, d: { subscribe_to_ids: [discordId] } }));
      clearInterval(heartbeat);
      heartbeat = setInterval(() => {
        if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify({ op: 3 }));
      }, d.heartbeat_interval);
    } else if (op === 0 && t === 'INIT_STATE') {
      clearTimeout(handshake);
      if (!d?.[discordId]) {
        retryDelay = maxRetryDelay;
        socket.close();
        return;
      }

      retryDelay = initialRetryDelay;
      showPresence(d[discordId].discord_status);
    } else if (op === 0 && t === 'PRESENCE_UPDATE' && d?.discord_user?.id === discordId) {
      showPresence(d.discord_status);
    }
  });

  socket.addEventListener('close', () => {
    clearInterval(heartbeat);
    clearTimeout(handshake);
    connection = undefined;
    showPresence();

    if (!document.hidden) {
      retryTimer = setTimeout(connectPresence, retryDelay);
      retryDelay = Math.min(retryDelay * 2, maxRetryDelay);
    }
  });
}

function disconnectPresence() {
  clearTimeout(retryTimer);
  connection?.close();
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) disconnectPresence();
  else connectPresence();
});
window.addEventListener('pagehide', disconnectPresence);
window.addEventListener('pageshow', connectPresence);
connectPresence();
