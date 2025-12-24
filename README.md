# 🖥️ H4CK3R N3WS

<div align="center">

![Matrix Green](https://img.shields.io/badge/Matrix-00FF00?style=for-the-badge&logo=matrix&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![AWS](https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazon-aws&logoColor=white)

**W3LC0M3 T0 TH3 D1G1T4L UND3RGR0UND**

*Matrix-themed serverless blog platform | Effect-TS + React + AWS*

**[Live Demo](https://d1x66x6fb1r9uj.cloudfront.net)** • **[Full Docs](./HACKER_NEWS.md)** • **[Dev Diary](./DEVELOPER_DIARY.md)**

</div>

---

## What Is This?

A production-ready blog platform with Matrix rain animations, terminal aesthetics, and full CRUD operations. Built from a battle-tested template in **5 minutes** with **zero deployment errors**.

**Features:** Matrix rain • Terminal UI • Blog posts • Tags • Author attribution • DynamoDB persistence • CloudFront CDN • Auto-deploy CI/CD

## Quick Start

```bash
# Clone and deploy
git clone https://github.com/lestrix/hacker-news-blog.git
cd hacker-news-blog
pnpm install
cd infra && pnpm sst deploy --stage production
```

**Local development:**
```bash
# Terminal 1: Backend
cd infra && pnpm sst dev

# Terminal 2: Frontend
cd apps/frontend && pnpm dev
```

## Tech Stack

**Backend:** Effect-TS • AWS Lambda • DynamoDB • SST v3
**Frontend:** React 18 • Vite • Canvas API
**DevOps:** GitHub Actions • CloudFront • TypeScript

## Documentation

| Doc | Purpose |
|-----|---------|
| [HACKER_NEWS.md](./HACKER_NEWS.md) | Complete technical docs, API, customization |
| [DEVELOPER_DIARY.md](./DEVELOPER_DIARY.md) | Build journey, decisions, lessons learned |
| [GITHUB_SETUP.md](./GITHUB_SETUP.md) | Repository setup and CI/CD configuration |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | How to contribute |

## Architecture

```
CloudFront CDN
    ↓
┌─────────────────┬──────────────────┐
│   S3 (React)    │  Lambda (API)    │
└─────────────────┴──────────────────┘
                      ↓
                  DynamoDB
```

## Why This Exists

This demonstrates the template pattern: invest time once (28 deployments), reuse forever. Every infrastructure lesson learned in [effect-serverless-todo](../effect-serverless-todo) is baked in.

**Result:** Template → production in 5 minutes.

## License

MIT - Fork it, hack it, make it yours!

---

<div align="center">

**TH3 M4TR1X H4S Y0U...** 💚

*Built with Effect-TS and 1337 code*

</div>
