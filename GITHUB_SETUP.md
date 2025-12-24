# GitHub Setup Guide

## Quick Push to GitHub

```bash
# 1. Create repo at github.com/new (name: hacker-news-blog)
# 2. Push code
git remote add origin https://github.com/YOUR_USERNAME/hacker-news-blog.git
git branch -M main
git push -u origin main
```

## Configure CI/CD

**GitHub Actions is already set up** in `.github/workflows/`:
- `ci.yml` - Quality checks on PRs
- `deploy.yml` - Auto-deploy to AWS on push to main

**Add Secrets:** Settings → Secrets and variables → Actions
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`

## Repository Settings

**About section:**
- Description: `Matrix-themed serverless blog platform built with Effect-TS, React, and AWS`
- Website: `https://d1x66x6fb1r9uj.cloudfront.net`
- Topics: `matrix`, `serverless`, `effect-ts`, `aws-lambda`, `react`, `typescript`, `sst`, `blog`

## Optional: Create Release

```bash
git tag -a v1.0.0 -m "Initial release: H4CK3R N3WS"
git push origin v1.0.0
```

GitHub → Releases → Create release → v1.0.0

**Release notes:**
```markdown
🎉 Matrix-themed hacker blog platform

Features: Matrix rain • Terminal UI • CRUD blog • Serverless AWS • Type-safe Effect-TS

Live: https://d1x66x6fb1r9uj.cloudfront.net
```

## Checklist

- [ ] Created GitHub repo
- [ ] Pushed code
- [ ] Added AWS secrets for CI/CD
- [ ] Configured repository description/topics
- [ ] Created release tag (optional)

---

*TH3 M4TR1X H4S Y0U...* 💚
