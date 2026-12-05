# As-Sa'adah Admission Form — Setup Guide (Roman Urdu)

## Aap ke paas kya hai
- `index.html` — poora form, aapke brand colours, logo, 5 steps, 14 MCQs, timer, proctoring, validation, review + submit. Yehi file GitHub par upload hogi.
- `Code.gs` — Apps Script code, jo form ka data Google Sheet mein save karega.
- Logo file `assaadah logo.png` — is ko **isi folder mein** rakhna hai, naam bilkul yehi ho: `assaadah logo.png`. Agar logo nahi hai to text logo dikhega.

## Ek zaroori baat — Google Form ki zaroorat nahi hai
Aap ne kaha tha ke HTML ko Google Form se connect karna hai. Asal mein sahi tareeqa ye hai:

**HTML Form (GitHub Pages) → Apps Script Web App → Google Sheet**

Google Form alag form hota hai, us ko HTML ke andar connect nahi karte. HTML form **khud** form hai, aur us ka data seedha Google Sheet mein jata hai. Sheet hi aap ki "Responses" hogi, bilkul Google Form ki tarah — wahan se aap merit list, filter, download sab kar sakte hain.

## Step 1 — GitHub par upload (5 minute)
1. GitHub.com par naya repository banayein, naam: `as-saadah-admission`
2. `index.html` aur `assaadah logo.png` dono upload karein (Add file > Upload files)
3. Settings > Pages > Branch: `main`, Folder: `/ (root)` > Save
4. 1-2 minute mein URL mil jayega, jaise: `https://aapka-username.github.io/as-saadah-admission/`
5. Yehi URL students ko dein ge.

## Step 2 — Google Sheet + Apps Script (5 minute)
1. Naya Google Sheet banayein, naam: `As-Sa'adah Admissions`
2. Upar menu: Extensions > Apps Script
3. Wahan jo default code hai, delete karke `Code.gs` ka pura code paste karein
4. Save karein (Ctrl+S)
5. Deploy > New deployment > Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Deploy dabayein, permission Allow karein
6. Jo Web App URL milega, wo copy karein — ye `/exec` par khatam hota hai.

## Step 3 — Dono ko connect karein (1 minute)
1. `index.html` kholein, ye line dhoondein:
   `const APPS_SCRIPT_URL = "";`
2. Us ke andar Step 2 wala URL paste karein:
   `const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfyc.../exec";`
3. File save karke dobara GitHub par upload karein (purani file replace kar dein)
4. Test karein: form bharein, submit karein, phir Google Sheet ke `Responses` tab mein check karein — poora data, score, time, violations sab aa jayega.

## Agar URL change ho
Apps Script mein dobara Deploy karein to **New version** banayein, URL wahi rehta hai. Agar naya deployment banaya to naya URL `index.html` mein update karna hoga.

## Form mein kya kya hai
- Step 0: Instructions (Urdu + English), 15 min rule, Speed Bonus, proctoring
- Step 1: Name, Guardian, CNIC (13 digits check), WhatsApp (03xxxxxxxxx check), City
- Step 2: Madrasah, Reference, Religious + Formal Education, Track, Laptop/Experience
- Step 3: 14 MCQs (Aptitude, English, Computer, Cybersecurity, Chip, GPU)
- Step 4: Practical scenario (3 steps), Availability, Motivation
- Step 5: Review + Score preview + Submit
- Success: Reference ID (ASA-xxxxxxxx) milta hai
- Timer 15:00, us ke baad har minute -2, har violation -2, Speed Bonus max +20 (sirf 50%+ accuracy par)
- Ek CNIC par sirf ek submission — Sheet mein bhi check hai, browser mein bhi
