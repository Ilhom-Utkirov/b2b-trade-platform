# GitHub Guide — simple instructions

Easy step-by-step instructions for working with this repository on GitHub.
Repository: **https://github.com/Ilhom-Utkirov/b2b-trade-platform**

---

## 0. One-time setup (already done for this project)

These steps were already completed, listed here so you know what happened
and can repeat them for future projects:

```bash
# 1. Turn the folder into a git repository
git init -b main

# 2. Tell git who you are (stored per-repository)
git config user.name  "Ilkhom Utkirov"
git config user.email "Inspiration9595@gmail.com"

# 3. Save the first snapshot of all files
git add .
git commit -m "Initial commit"

# 4. Create the repository on GitHub and upload (needs GitHub CLI: `brew install gh`, then `gh auth login`)
gh repo create b2b-trade-platform --public --source=. --remote=origin --push
```

---

## 1. Daily workflow — saving your changes to GitHub

Every time you change files and want to upload, run these **three commands**
from the project folder:

```bash
git add .                          # 1. stage all changed files
git commit -m "Describe change"    # 2. save a snapshot with a short message
git push                           # 3. upload to GitHub
```

Example:

```bash
git add .
git commit -m "Add Russian language"
git push
```

Useful before committing:

```bash
git status     # which files changed?
git diff       # what exactly changed inside them?
```

## 2. Getting changes FROM GitHub

If you (or a teammate) edited the code on another computer or on github.com:

```bash
git pull       # download and apply the latest changes
```

Run `git pull` before you start working to avoid conflicts.

## 3. For the backend engineer (or any teammate)

To get a copy of the project:

```bash
git clone https://github.com/Ilhom-Utkirov/b2b-trade-platform.git
cd b2b-trade-platform
open index.html        # runs immediately — no install step
```

Since the repository is public, no invitation is needed to read it.
To let someone **push changes**, invite them on GitHub:
*repository page → Settings → Collaborators → Add people*.

## 4. Working on a feature without breaking main (optional, recommended later)

```bash
git checkout -b feature/inquiry-improvements   # create + switch to a new branch
# ...edit files, add + commit as usual...
git push -u origin feature/inquiry-improvements
```

Then open a **Pull Request** on github.com to merge it into `main`.
For now, while you work alone, committing straight to `main` is fine.

## 5. Free live demo with GitHub Pages (optional)

Because this is a static site, GitHub can host it for free:

1. Open the repository on github.com
2. **Settings → Pages**
3. Under *Build and deployment*, set **Source = Deploy from a branch**,
   branch **main**, folder **/ (root)**, click **Save**
4. After ~1 minute the site is live at:
   `https://ilhom-utkirov.github.io/b2b-trade-platform/`

Every `git push` updates the live site automatically.

## 6. Fixing common problems

| Problem | Fix |
|---|---|
| `git push` rejected ("fetch first") | Run `git pull`, resolve if asked, then `git push` again |
| Committed with a wrong message | `git commit --amend -m "New message"` (only if not pushed yet) |
| Want to discard changes in one file | `git checkout -- index.html` (irreversible!) |
| Want to see history | `git log --oneline` |
| Accidentally deleted a file | `git checkout -- path/to/file` restores the last committed version |
