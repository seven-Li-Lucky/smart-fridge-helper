# GitHub Pages Deployment Guide (Stable Long-Term Access)

This project is a static frontend site, so GitHub Pages is a good long-term hosting option.

## What you get
- Stable long-term URL (not a temporary tunnel)
- Auto deploy on every push to `main`
- Free hosting

## Files already added
- `.gitignore`
- `.github/workflows/deploy-pages.yml`

## Steps
1. Create an empty GitHub repository (example: `smart-fridge-helper`).
2. Run these commands in project root:

```bash
git add .
git commit -m "feat: setup stable GitHub Pages deployment"
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```

3. Open repository `Settings -> Pages`.
4. In `Build and deployment`, choose `GitHub Actions`.
5. Wait for Actions to finish, then open:
   `https://<YOUR_GITHUB_USERNAME>.github.io/<YOUR_REPO_NAME>/`

## Notes
- This is a project pages URL with repo path.
- You can bind a custom domain later in `Settings -> Pages`.
