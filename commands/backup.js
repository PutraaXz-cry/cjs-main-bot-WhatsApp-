const fs = require("fs");
const path = require("path");
const { database } = require("../utils/database");

module.exports = {
  name: "backup",
  description: "Backup script files",
  execute: async (context) => {
    const { sock, sender } = context;
    
    try {
      const backupDir = path.join(__dirname, "../backups");
      if (!fs.existsSync(backupDir)) {
        fs.mkdirSync(backupDir, { recursive: true });
      }
      
      const timestamp = new Date().getTime();
      const backupFile = `backup_${timestamp}.json`;
      
      const commandsDir = path.join(__dirname, "../commands");
      const commands = fs.readdirSync(commandsDir).filter(f => f.endsWith(".js"));
      
      const backupData = {
        timestamp: new Date().toLocaleString(),
        totalCommands: commands.length,
        commands: commands,
        backupFile: backupFile
      };
      
      database.write(`backups/${backupFile}`, backupData);
      
      await sock.sendMessage(sender, {
        text: `Backup created!\n\nFile: ${backupFile}\nCommands: ${commands.length}`
      });
    } catch (error) {
      await sock.sendMessage(sender, {
        text: `Backup error: ${error.message}`
      });
    }
  }
};