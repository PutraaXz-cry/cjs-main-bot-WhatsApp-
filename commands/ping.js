module.exports = {
  name: "ping",
  description: "Check bot response time",
  execute: async (context) => {
    const { sock, sender, message } = context;
    const start = Date.now();
    
    await sock.sendMessage(sender, {
      text: "Ping Kamu!!"
    });
    
    const delay = Date.now() - start;
    await sock.sendMessage(sender, {
      text: `Response time: ${delay}ms`
    });
  }
};