const { decrypt } = require("../utils/encryption");

module.exports = {
  name: "decrypt",
  description: "Decrypt text",
  execute: async (context) => {
    const { sock, sender, args } = context;
    
    if (args.length === 0) {
      await sock.sendMessage(sender, {
        text: "Usage: !decrypt <encrypted_text>"
      });
      return;
    }
    
    const text = args.join(" ");
    
    try {
      const decrypted = decrypt(text);
      await sock.sendMessage(sender, {
        text: `Decrypted:\n\n${decrypted}`
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: `Error: ${error.message}`
      });
    }
  }
};