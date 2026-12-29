import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd();
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const manifest=JSON.parse(read('web/manifest.webmanifest'));
const capacitor=JSON.parse(read('mobile/capacitor.config.json'));
const packageJson=JSON.parse(read('package.json'));
const sw=read('web/sw.js');
const index=read('web/index.html');
const mark=read('web/lernyva-mark.svg');
const png192=fs.readFileSync(path.join(root,'web/icon-192.png'));
const png512=fs.readFileSync(path.join(root,'web/icon-512.png'));

assert.equal(manifest.name,'Lernyva — AI Learning Workspace');
assert.equal(manifest.short_name,'Lernyva');
assert.equal(manifest.start_url,'/');
assert.equal(manifest.scope,'/');
assert.equal(capacitor.appName,'Lernyva');
const androidPackage=JSON.parse(read('mobile/package.json'));
assert.equal(androidPackage.name,'lernyva-android');
assert.equal(androidPackage.version,'17.0.0');
// This identifier is intentionally stable: changing it would break in-place Android upgrades.
assert.equal(capacitor.appId,'com.bilvion.focus');
assert.match(index,/<title>Lernyva —/);
assert.ok(index.includes('lernyva-mark.svg'));
assert.ok(mark.startsWith('<svg'));
assert.equal(png192.readUInt32BE(16),192);
assert.equal(png192.readUInt32BE(20),192);
assert.equal(png512.readUInt32BE(16),512);
assert.equal(png512.readUInt32BE(20),512);
assert.match(index,/<strong>Lernyva<\/strong>/);
assert.match(sw,/lernyva-v34-brand1/);
assert.match(read('web/v7.js'),/lernyva-v34-brand1/);
assert.ok(!/cavusogluercument\/bilvion-focus/i.test(read('README.md')));
assert.match(read('README.md'),/cavusogluercument\/lernyva\.git/);
for (const file of ['.github/workflows/android.yml','.github/workflows/qa.yml','mobile/native/android-ui.js','mobile/native/android-experience.js','mobile/native/android-focus-core.js','mobile/native/android-ai.mjs','mobile/PRIVACY_POLICY_DRAFT.html','web/pdf-export.mjs','web/v8.js']) {
  assert.doesNotMatch(read(file),/bilvion\s+(focus|technology|assistant|asistan)/i,`${file} must use the new display brand`);
}
assert.match(read('mobile/native/android-focus-core.js'),/title:'Lernyva'/);
assert.match(read('web/pdf-export.mjs'),/Lernyva/);
assert.match(read('web/v3.js'),/bilvion-focus-backup-v1/);
assert.match(sw,/X-Bilvion-Asset'\)==='34/);
for(const icon of manifest.icons)assert.ok(fs.existsSync(path.join(root,'web',icon.src.replace(/^\//,''))),`Missing PWA icon: ${icon.src}`);
assert.equal(packageJson.version,'34.0.0-rc.1');
console.log('PASS Lernyva brand: web/Android display identity, PWA manifest, icon assets, v34 cache gate and stable Android application ID');
