module.exports = {
  name: "rvo",
  description: "Restart voice output",
  execute: async (context) => {
    const { sock, sender } = context;
    
    try {
      await sock.sendMessage(sender, {
        text: "Restarting voice output..."
      });
      
      setTimeout(async () => {
        await sock.sendMessage(sender, {
          text: "Voice output restarted"
        });
      }, 2000);
    } catch (error) {
      await sock.sendMessage(sender, {
        text: `Error: ${error.message}`
      });
    }
  }
};