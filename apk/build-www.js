// ওয়েব অ্যাপের ফাইল (../) থেকে www/ বানায়: CDN লাইব্রেরি লোকাল কপি করে, যাতে অ্যাপ নিজের ভেতর থেকেই লোড হয়।
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), www = path.join(__dirname, 'www'), nm = path.join(__dirname, 'node_modules');
fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(path.join(www, 'vendor'), { recursive: true });

for (const f of ['index.html', 'style.css', 'script.js', 'manifest.json', 'logo.png']) fs.copyFileSync(path.join(root, f), path.join(www, f));
fs.cpSync(path.join(root, 'icons'), path.join(www, 'icons'), { recursive: true });

const VENDOR = [
  ['supabase.min.js', '@supabase/supabase-js/dist/umd/supabase.js', /<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@[^"]+"><\/script>/],
  ['html2canvas.min.js', 'html2canvas/dist/html2canvas.min.js', /<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/html2canvas@[^"]+"><\/script>/],
  ['jspdf.umd.min.js', 'jspdf/dist/jspdf.umd.min.js', /<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/jspdf@[^"]+"><\/script>/],
];
let html = fs.readFileSync(path.join(www, 'index.html'), 'utf8');
for (const [out, src, re] of VENDOR) {
  if (!re.test(html)) throw new Error('index.html-এ স্ক্রিপ্ট ট্যাগ পাওয়া যায়নি: ' + out);
  fs.copyFileSync(path.join(nm, src), path.join(www, 'vendor', out));
  html = html.replace(re, `<script src="vendor/${out}"></script>`);
}
// অ্যাপের ভেতরে ওয়েবের "অ্যাপ ইনস্টল" বাটন/সার্ভিস ওয়ার্কার দরকার নেই; স্ক্রিপ্টে Capacitor দেখে নিজেই বন্ধ হয়
// নতুন ভার্সন যাচাইয়ের জন্য রিপোর নাম (owner/repo)। CI-তে নিজে থেকে পাওয়া যায়; লোকালি না থাকলে যাচাই বন্ধ থাকে।
const repo = (process.env.GITHUB_REPOSITORY || '').replace(/[^\w./-]/g, '');
html = html.replace('<script src="script.js"></script>', `<script>window.APP_REPO=${JSON.stringify(repo)}</script><script src="script.js"></script>`);
html = html.replace(',viewport-fit=cover', ''); // স্ট্যাটাস বার/নেভিগেশন বারের নিচে কনটেন্ট যেন না ঢোকে
fs.writeFileSync(path.join(www, 'index.html'), html);
console.log('www প্রস্তুত:', fs.readdirSync(www).join(', '));
