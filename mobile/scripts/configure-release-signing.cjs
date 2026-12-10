const fs = require('node:fs');
const path = require('node:path');

const gradleFile = path.resolve(__dirname, '../android/app/build.gradle');
if (!fs.existsSync(gradleFile)) throw new Error('Android app/build.gradle not found. Run Capacitor add/sync first.');

const original = fs.readFileSync(gradleFile, 'utf8');
if (original.includes('reputixRelease')) throw new Error('Release signing configuration already exists; refusing to inject it twice.');

const signingBlock = '\n    signingConfigs {\n        reputixRelease {\n            storeFile file(System.getenv(\'RELEASE_STORE_FILE\'))\n            storePassword System.getenv(\'RELEASE_STORE_PASSWORD\')\n            keyAlias System.getenv(\'RELEASE_KEY_ALIAS\')\n            keyPassword System.getenv(\'RELEASE_KEY_PASSWORD\')\n        }\n    }\n\n';

const buildTypesPattern = new RegExp(String.raw`\\bbuildTypes\\s*\\{\\s*release\\s*\\{`);
if (!buildTypesPattern.test(original)) throw new Error('Could not locate the generated Android release buildTypes block.');

let updated = original.replace(new RegExp(String.raw`\\bbuildTypes\\s*\\{`), signingBlock + '    buildTypes {');
updated = updated.replace(buildTypesPattern, match => match + '\\n            signingConfig signingConfigs.reputixRelease');
if (updated === original || !updated.includes('signingConfig signingConfigs.reputixRelease')) throw new Error('Release signing configuration was not applied.');

fs.writeFileSync(gradleFile, updated);
console.log('Configured the generated Android release build to use CI-provided signing secrets.');
