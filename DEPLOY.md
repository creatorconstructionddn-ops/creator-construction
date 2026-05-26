# GitHub Pages par deploy kaise karein

## Pehle GitHub par repo banao

Terminal mein ye commands chalao:

```bash
cd creator-construction

git init
git add .
git commit -m "Creator Construction website"

# GitHub par naya repo banao (website name: creator-construction)
gh repo create creator-construction --public --source=. --remote=origin --push
```

Ya manually: GitHub.com → **New repository** → naam `creator-construction` → phir:

```bash
git remote add origin https://github.com/AAPKA-USERNAME/creator-construction.git
git branch -M main
git push -u origin main
```

### Push error: `RPC failed; HTTP 400` (bada upload)

Agar push ~8–10 MB par fail ho, pehle ye chalao (sirf is Mac par):

```bash
git config --global http.postBuffer 524288000
git config --global http.version HTTP/1.1
git push -u origin main
```

Images compress ho chuki hain; catalog PDF ~5 MB hai — GitHub limit se kam hai.

## GitHub Pages ON karo (sirf ek baar)

1. Kholo: https://github.com/creatorconstructionddn-ops/creator-construction/settings/pages
2. **Build and deployment** → **Source**: **GitHub Actions** (Deploy from a branch mat chuno)
3. Wapas **Actions** tab → workflow **Deploy to GitHub Pages** → pehla run green ho
4. Site URL (2–3 min):

   **https://creatorconstructionddn-ops.github.io/creator-construction/**

Har `git push` ke baad CI automatically deploy karega (`.github/workflows/pages.yml`).

### CI fail ho to check karo

- Settings → Pages → Source = **GitHub Actions**
- Actions tab mein error log kholo
- Repo **public** hona chahiye (free Pages ke liye)

## Custom domain (optional)

Agar `creatorconstruction.in` lagana ho:

1. Pages → **Custom domain** → `creatorconstruction.in`
2. Domain DNS mein CNAME: `AAPKA-USERNAME.github.io` ya GitHub ke diye A records

`index.html` mein canonical URL update karo jab domain live ho.

## Speed tips (already applied)

- Heavy canvas 3D animation hata di
- Hero mein 4 photos slider (kshitij + 3 site)
- Images smaller size (`w=600`)
- PDF ~5MB — pehli baar download slow ho sakta hai; compress karo agar chaho: [ilovepdf.com](https://www.ilovepdf.com/compress_pdf)

## Local test

```bash
python3 -m http.server 8080
# http://localhost:8080
```
