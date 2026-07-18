const crypto = require("crypto");

const algoruthm = "aes-256-cbc";
const secretKey = cryto.randomBytes(32);
const iv = crypto.randomBytes(16);

function encrypt(text) {
  try {
   const cipher = crypto.createCipheriv(algorithm, secretKey, iv);
  let encrypted = cipher.update(text, "utf-8", "hex");
  encrypted += cipher.final("hex");
  return iv.toString("hex") + ":" + encrypted; 
} catch (error) {
  throw new Error(`Encryption error: ${error.message}`);
  }
}

function decrypt(text) {
  try {
    const parts = text.split(":");
    const iv = Buffer.from(parts[0], "hex");
    const encrypted = parts[1];
    const decipher = crypto.createDecipheriv(algorithm, secretKey, iv);
    let decrypted = decipher.update(encrypted, "hex", "utf-8");
    decrypted += decipher.final("utf-8");
    return decrypted; 
  } catch (error) {
    throw new Error(`Decryption error: ${error.message}`);
  }
}

module.exports = { encrypt, decrypt };