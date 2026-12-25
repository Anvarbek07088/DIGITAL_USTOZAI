#!/bin/bash
# Yangi saytni alohida "yangi-sayt" tarmog'iga yuklaydi. Hozirgi sayt (main) o'zgarmaydi.
set -e
cd "$(dirname "$0")"
git switch yangi-sayt 2>/dev/null || git switch -c yangi-sayt
# Eski sayt fayllari faqat shu tarmoqdan olinadi, main'da turaveradi. Saqlanmagan o'zgarish bo'lsa, git to'xtaydi.
git rm -rq --ignore-unmatch -- index.html ilova.js uslub.css sozlama.js savollar.js darsliklar.js 404.html belgi-96.png sitemap.xml robots.txt og.png favicon.ico favicon-192.png belgi-180.png belgi-512.png belgi.svg google9f51748376c15479.html shrift aloqa asboblar attestatsiya darsliklar ic3-gs6 kabinet kitoblar muallif tayyorgarlik-rejasi testlar
git add -A
git diff --cached --quiet || git commit -m "Yangi sayt: Next.js, hisoblar, admin panel"
git push -u origin yangi-sayt
echo "Tayyor. Vercel 1-2 daqiqada sinov manzilini tayyorlaydi."
