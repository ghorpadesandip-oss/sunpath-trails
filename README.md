# Sunpath Trails (demo travel site)

A test website for searching and "booking" sample holiday packages, flights and hotels.
The company, trips and prices are made up. No payment is taken and nothing is sent to a server.

## Files

| File | What it does |
|---|---|
| `public/index.html` | Page layout |
| `public/styles.css` | Colours and layout |
| `public/data.js` | Sample packages, flights and hotels |
| `public/app.js` | Search, sort, booking popup, My trips |
| `netlify.toml` | Tells Netlify to publish the `public` folder |

No build step and no installs are needed.

## Run on your computer

```bash
python3 -m http.server 4173 --directory public
```

Open http://localhost:4173

## Put it online

### 1. GitHub (one time)

1. Sign in at https://github.com (create an account if you need one).
2. Go to https://github.com/new, name the repository `sunpath-trails`, and create it
   **without** a README, .gitignore or licence.
3. In this folder, run the two commands below, replacing `YOUR-USERNAME`.

```bash
git remote add origin https://github.com/YOUR-USERNAME/sunpath-trails.git
```

```bash
git push -u origin main
```

GitHub asks you to sign in. When asked for a password in the terminal, use a
personal access token (GitHub > Settings > Developer settings), not your account password.

### 2. Netlify (one time)

1. Sign in at https://app.netlify.com with your GitHub account.
2. Choose **Add new project** > **Import an existing project** > **GitHub**.
3. Allow Netlify to read the `sunpath-trails` repository and select it.
4. Leave the build command empty. The publish directory is `public` (read from `netlify.toml`).
5. Press **Deploy**. Netlify gives you a public address ending in `.netlify.app`.

## Update the live site

Before your first commit, tell Git who you are (one time). The repository is public, so use the
private `noreply` address shown in GitHub > Settings > Emails.

```bash
git config --global user.name "Your Name"
```

```bash
git config --global user.email "YOUR-NOREPLY-ADDRESS"
```

Change a file, then run:

```bash
git add -A
```

```bash
git commit -m "Describe your change"
```

```bash
git push
```

Netlify redeploys automatically after each push.
