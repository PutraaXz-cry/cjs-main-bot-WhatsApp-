const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require("@whiskeysockets/baileys");
const path = require("path");
const fs = require("fs");
const config = require("./config");
const { logger } = require("./utils/logger");

const sessionsDir = path.join(__dirname, "sessions");
if (!fs.existsSync(sessionsDir)) {
  fs.mkdirSync(sessionsDir, { recursive: true });
}

let commands = {};

function loadCommands() {
  const commandsDir = path.join(__dirname, "commands");
  
  if (!fs.existsSync(commandsDir)) {
    fs.mkdirSync(commandsDir, { recursive: true });
    return; 
  }
  
  fs.readdirSync(commandsDir).forEach(file => {
    if (file.endsWith(".js")) {
      try {
        delete require.cache[require.resolve(path.join(commandsDir, file))];
        const command = require(path.join(commandsDir, file));
        commands[command.name] = command; 
        logger.info(`Command loaded: ${command.name}`);
      } catch (error) {
        logger.error(`Error loading ${file}: ${error.message}`);
      }
    }
  });
}

async function connectBot() {
  try {
    const { state, saveCreds } = await useMultiFileAuthState(sessionsDir);
    const sock = makeWASocket({
      auth: state, 
      logger: logger, 
      printQRInTerminal: false,
    });
    
    sock.ev.on("connection.update", async (update) => {
      const { connection, lastDisconnect, pairingCode } = update; 
      
      if (pairingCode) {
        console.log(`\n Pairing Code: ${pairingCode}\n`);
      }
      
      if (connection === "close") {
        const shouldReconnect = ((lastDisconnect?.error)?.output?.statusCode !== DisconnectReason.loggedOut);
        if (shouldReconnect) {
          await delay(3000);
          connectBot();
        }
      } else if (connection === "open") {
        console.log(`Bot connected as ${sock.user.name}`);
      }
    });
    
    sock.ev.on("creds.update", saveCreds);
    
    sock.ev.on("messages.upsert", async ({ messages }) => {
      for (const message of messages) {
        if (message.key.fromMe) continue; 
        if (!message.message) continue; 
        
        const text = message.message.conversation || message.message.extendedTextMessage?.text || "";
        if (!text.startsWith(config.prefix)) continue;
        
        const args = text.slice(config.prefix.length).trim().split(/ +/);
        const command = args.shift().toLowerCase();
        
        if (commands[command]) {
          try {
            await commands[command].execute({
              sock: sock, 
              message: message, 
              sender: message.key.remoteJid,
              text: text,
              args: args, 
              pushName: message.pushName
            });
          } catch (error) {
            logger.error(`Error: ${error.message}`);
          }
        }
      }
    });
    
    loadCommands();
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}

connectBot().catch(console.error);