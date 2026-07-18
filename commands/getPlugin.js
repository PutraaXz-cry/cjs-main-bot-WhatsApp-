const fs = require("fs");
const path = require("path");

module.exports = {
  name: "getplugin",
  description: "Get list of plugins",
  execute: async (context) => {
    const { sock, sender, args } = context;
    
    try {
      const commandsDir = path.join(__dirname, "../commands");
      const plugins = fs.readdirSync(commandsDir)
        .filter(f => f.endsWith(".js"))
        .map(f => f.replace(".js", ""));
      
      if (args.length === 0) {
        let list = "Available Plugins:\n\n";
        plugins.forEach((plugin, index) => {
          list += `${index + 1}. ${plugin}\n`;
        });
        
        await sock.sendMessage(sender, {
          text: list
        });
      } else {
        const pluginName = args[0];
        const pluginFile = path.join(commandsDir, `${pluginName}.js`);
        
        if (fs.existsSync(pluginFile)) {
          const content = fs.readFileSync(pluginFile, "utf-8");
          await sock.sendMessage(sender, {
            text: `Plugin: ${pluginName}\n\n\`\`\`\n${content.substring(0, 500)}...\n\`\`\``
          });
        } else {
          await sock.sendMessage(sender, {
            text: `Plugin ${pluginName} not found`
          });
        }
      }
    } catch (error) {
      await sock.sendMessage(sender, {
        text: `Error: ${error.message}`
      });
    }
  }
};