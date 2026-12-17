// GitHub Actions icinde her derlemede ayni imza anahtarini kullanir.
const fs = require('fs'); const os = require('os'); const path = require('path');
if (!process.env.GITHUB_ACTIONS) process.exit(0);
const b64 = fs.readFileSync(path.join(__dirname, '..', 'keystore.b64'), 'utf8').trim();
const buf = Buffer.from(b64, 'base64');
const dirs = new Set([path.join(os.homedir(), '.android')]);
if (process.env.ANDROID_USER_HOME) dirs.add(process.env.ANDROID_USER_HOME);
if (process.env.ANDROID_SDK_HOME) dirs.add(path.join(process.env.ANDROID_SDK_HOME, '.android'));
for (const d of dirs) { fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'debug.keystore'), buf); console.log('Sabit debug anahtari yazildi:', d); }
if (process.env.GITHUB_ENV) fs.appendFileSync(process.env.GITHUB_ENV, 'ANDROID_USER_HOME=' + path.join(os.homedir(), '.android') + '\n');
