# H4CK3R N3WS - Technical Documentation

## Overview

Matrix-themed serverless blog platform built with Effect-TS, SST v3, React, and DynamoDB. Created from a battle-tested template in under 5 minutes with zero deployment errors.

**Live:** https://d1x66x6fb1r9uj.cloudfront.net

## Design System

### Matrix Aesthetic
- **Colors:** Pure black (#000000) + Matrix green (#00ff00)
- **Animation:** Falling Japanese katakana + binary rain (Canvas API)
- **Effects:** CRT scan lines, text glow, glitch hovers, blinking cursors
- **Typography:** Share Tech Mono (monospace), ALL CAPS, leet speak
- **Style:** Terminal/hacker aesthetic with ASCII art header

## Post Schema

```typescript
interface Post {
  id: string;           // Auto-generated
  title: string;        // 1-200 characters
  content: string;      // Main content
  author: string;       // 1-100 characters
  tags: string[];       // Max 10 tags
  published: boolean;   // Draft/published status
  createdAt: string;    // ISO timestamp
  updatedAt?: string;   // Auto-updated on PATCH
}
```

**CRUD Operations:** Create • Read • Update • Delete • List all

## Quick Start

**Development:**
```bash
cd infra && pnpm sst dev          # Terminal 1: Backend
cd apps/frontend && pnpm dev      # Terminal 2: Frontend
```

**Production:**
```bash
cd infra && pnpm sst deploy --stage production
```

## Architecture

```
CloudFront CDN
    ↓
┌─────────────────┬──────────────────┐
│   S3 Bucket     │  Lambda Function │
│   (React SPA)   │  (Node.js 20)   │
└─────────────────┴──────────────────┘
                      ↓
                  DynamoDB
                  PostsTable
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check + post count |
| GET | `/posts` | List all posts |
| POST | `/posts` | Create post |
| GET | `/posts/:id` | Get single post |
| PATCH | `/posts/:id` | Update post |
| DELETE | `/posts/:id` | Delete post |

## Tech Stack

- **Effect-TS 3.x** - Functional TypeScript + runtime validation
- **AWS Lambda** - Node.js 20 serverless compute
- **DynamoDB** - NoSQL database with on-demand billing
- **React 18 + Vite 6** - Frontend with Canvas API animations
- **SST v3** - Infrastructure as Code
- **CloudFront + S3** - Global CDN and static hosting
- **TypeScript 5.6** - End-to-end type safety
- **pnpm Workspaces** - Monorepo management

## Customization

**Colors** ([index.css](apps/frontend/src/index.css)):
```css
:root {
  --matrix-green: #00ff00;
  --matrix-dark-green: #003300;
  --background: #000000;
}
```

**Matrix Rain** ([App.tsx](apps/frontend/src/App.tsx)):
```typescript
const CHARS = "ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ01";
```

**Add Post Fields:**
1. Update [Post.ts](packages/shared/src/schemas/Post.ts)
2. Update [index.ts](apps/backend/src/index.ts)
3. Update [App.tsx](apps/frontend/src/App.tsx)

## Maintenance

```bash
# View logs
cd infra && pnpm sst console

# Update dependencies
pnpm update -r

# Clean build
pnpm clean && pnpm install && pnpm build
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Matrix effect not showing | Hard refresh (Cmd+Shift+R), check console |
| Posts not persisting | Verify DynamoDB table exists, check Lambda permissions |
| Deployment fails | Check AWS credentials, review CloudWatch logs |

## Future Enhancements

- [ ] User authentication (Cognito)
- [ ] Markdown editor with preview
- [ ] Image uploads to S3
- [ ] Comment system
- [ ] Search/filter by tags
- [ ] RSS feed
- [ ] Social sharing

## Related Documentation

- [DEVELOPER_DIARY.md](./DEVELOPER_DIARY.md) - Build journey and technical decisions
- [effect-serverless-todo](../effect-serverless-todo) - Original template (28 deployments)

## License

MIT - Fork it, hack it, make it yours!

---

**W3LC0M3 T0 TH3 D1G1T4L UND3RGR0UND** 💚
