// GitHub Actions icinde her derlemede ayni imza anahtarini kullanir.
const fs = require('fs'); const os = require('os'); const path = require('path');
if (!process.env.GITHUB_ACTIONS) process.exit(0);
const dir = path.join(os.homedir(), '.android');
fs.mkdirSync(dir, { recursive: true });
const b64 = fs.readFileSync(path.join(__dirname, '..', 'keystore.b64'), 'utf8').trim();
fs.writeFileSync(path.join(dir, 'debug.keystore'), Buffer.from(b64, 'base64'));
console.log('Sabit debug anahtari yazildi');
