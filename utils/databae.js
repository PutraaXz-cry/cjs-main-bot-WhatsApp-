const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "../data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const database = {
  read: (filename) => {
    try {
      const filePath = path.join(dataDir, `${filename}.json`);
      if (!fs.existsSync(filePath)) {
        return null;
      }
      const data = fs.readFileSync(filePath, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      return null;
    }
  },

  write: (filename, data) => {
    try {
      const filePath = path.join(dataDir, `${filename}.json`);
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
      return true;
    } catch (error) {
      console.error(`Error writing ${filename}:`, error.message);
      return false;
    }
  },

  append: (filename, newData) => {
    try {
      const filePath = path.join(dataDir, `${filename}.json`);
      let data = [];
      if (fs.existsSync(filePath)) {
        data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      }
      data.push(newData);
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
      return true;
    } catch (error) {
      console.error(`Error appending to ${filename}:`, error.message);
      return false;
    }
  },

  delete: (filename) => {
    try {
      const filePath = path.join(dataDir, `${filename}.json`);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        return true;
      }
      return false;
    } catch (error) {
      console.error(`Error deleting ${filename}:`, error.message);
      return false;
    }
  }
};

module.exports = { database };