const { encrypt } = require("../utils/encryption");

module.exports = {
  name: "encrypt",
  description: "Encrypt text",
  execute: async (context) => {
    const { sock, sender, args } = context;
    
    if (args.length === 0) {
      await sock.sendMessage(sender, {
        text: "Usage: !encrypt <text>"
      });
      return;
    }
    
    const text = args.join(" ");
    
    try {
      const encrypted = encrypt(text);
      await sock.sendMessage(sender, {
        text: `Encrypted:\n\n${encrypted}`
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: `Error: ${error.message}`
      });
    }
  }
};