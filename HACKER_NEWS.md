# H4CK3R N3WS - Digital Underground Blog

## 🎯 What Is This?

A Matrix-themed hacker-style news blog built with Effect-TS, SST v3, React, and DynamoDB.
Created from the `effect-serverless-template` in under 5 minutes!

## 🎨 Design Features

### Matrix Aesthetic
- **Pure Black Background** (#000000)
- **Matrix Green** (#00ff00) for all text and UI elements
- **Falling Code Animation** - Japanese characters and binary rain in background
- **CRT Screen Effect** - Retro monitor scan lines
- **Text Glow** - Animated green glow on all text
- **Terminal Style** - Monospace fonts, uppercase text
- **Glitch Effects** - Hover animations on interactive elements
- **Blinking Cursors** - Terminal-style input indicators

### Typography
- **Font:** Share Tech Mono (Google Fonts)
- **ASCII Art Header:** HACKERNEWS in large letters
- **Leet Speak:** "N3WS FR0M TH3 D1G1T4L UND3RGR0UND"
- **ALL CAPS** for that authentic hacker vibe

## 📝 Features

### Blog Post Management
- ✅ Create new blog posts
- ✅ Edit existing posts
- ✅ Delete posts (with confirmation)
- ✅ Publish/Draft status toggle
- ✅ Tags support (up to 10 per post)
- ✅ Author attribution
- ✅ Timestamps (created/updated)
- ✅ Full CRUD operations

### Post Schema
```typescript
{
  id: string;           // Auto-generated
  title: string;        // 1-200 characters
  content: string;      // Main content
  author: string;       // Author name (1-100 chars)
  tags: string[];       // Array of tags (max 10)
  published: boolean;   // Publish status
  createdAt: string;    // ISO timestamp
  updatedAt?: string;   // Optional update timestamp
}
```

## 🚀 Quick Start

### Development
```bash
# Terminal 1: Backend
cd /Users/kong/git/hacker-news-blog/infra
pnpm sst dev

# Terminal 2: Frontend
cd /Users/kong/git/hacker-news-blog/apps/frontend
pnpm dev
```

### Production Deployment
```bash
cd /Users/kong/git/hacker-news-blog/infra
pnpm sst deploy --stage production
```

## 🏗️ Architecture

```
┌─────────────────────────────────────────┐
│       HACKER NEWS BLOG STACK             │
├─────────────────────────────────────────┤
│                                          │
│  CloudFront (CDN)                        │
│       │                                  │
│       ├──▶ S3 Static Site               │
│       │    └─ React Matrix UI           │
│       │                                  │
│       └──▶ Lambda Function URL          │
│            └─ DynamoDB PostsTable       │
│                                          │
└─────────────────────────────────────────┘
```

## 🎮 API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check with post count |
| GET | `/posts` | List all blog posts |
| POST | `/posts` | Create new post |
| GET | `/posts/:id` | Get single post |
| PATCH | `/posts/:id` | Update post |
| DELETE | `/posts/:id` | Delete post |

## 💻 Tech Stack

**Backend:**
- Effect-TS 3.x - Functional TypeScript
- AWS Lambda (Node.js 20)
- DynamoDB - NoSQL database
- SST v3 - Infrastructure as Code

**Frontend:**
- React 18 - UI library
- Vite 6 - Build tool
- Matrix-themed CSS with animations

**Shared:**
- Effect Schema - Runtime validation
- pnpm Workspaces - Monorepo

## 🎨 Customization

### Change Colors
Edit `apps/frontend/src/index.css`:
```css
:root {
  --matrix-green: #00ff00;      /* Primary color */
  --matrix-dark-green: #003300; /* Secondary */
  --background: #000000;         /* Background */
}
```

### Modify Matrix Rain
Edit `apps/frontend/src/App.tsx`:
```typescript
const CHARS = "ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ01";
// Change characters or add more
```

### Add New Post Fields
1. Update schema: `packages/shared/src/schemas/Post.ts`
2. Update backend: `apps/backend/src/index.ts`
3. Update frontend: `apps/frontend/src/App.tsx`

## 🔧 Maintenance

### View Logs
```bash
cd infra
pnpm sst console
```

### Update Dependencies
```bash
pnpm update -r
```

### Clean Build
```bash
pnpm clean
pnpm install
pnpm build
```

## 🎯 Future Enhancements

### Possible Additions:
- [ ] User authentication
- [ ] Comment system
- [ ] Post categories
- [ ] Search functionality
- [ ] Markdown support for content
- [ ] Image uploads
- [ ] Social sharing
- [ ] RSS feed
- [ ] Dark/Matrix toggle (if you want to betray the Matrix 😉)

## 🐛 Troubleshooting

### Frontend Not Showing Matrix Effect
- Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser console for errors
- Verify CSS animations are supported

### Posts Not Persisting
- Check DynamoDB table exists
- Verify Lambda has correct permissions
- Check CloudWatch logs

### Deployment Issues
- Ensure AWS credentials are configured
- Check SST version compatibility
- Review deployment logs

## 📖 Documentation

See the original template docs for more details:
- [TEMPLATE_GUIDE.md](../effect-serverless-template/TEMPLATE_GUIDE.md)
- [DEVELOPER_DIARY.md](../effect-serverless-todo/DEVELOPER_DIARY.md)

## 🎬 ASCII Art Examples

```
 _   _    _    ____ _  _______ ____
| | | |  / \  / ___| |/ / ____|  _ \
| |_| | / _ \| |   | ' /|  _| | |_) |
|  _  |/ ___ \ |___| . \| |___|  _ <
|_| |_/_/   \_\____|_|\_\_____|_| \_\

 _   _ _____ __        ______
| \ | | ____\ \      / / ___|
|  \| |  _|  \ \ /\ / /\___ \
| |\  | |___  \ V  V /  ___) |
|_| \_|_____|  \_/\_/  |____/
```

## 🔐 Security Notes

- This is a demo application
- Add authentication before production use
- Validate all inputs
- Use environment variables for secrets
- Enable AWS WAF for production
- Set up DynamoDB backups

## 📜 License

MIT - Fork it, hack it, make it yours!

---

**W3LC0M3 T0 TH3 D1G1T4L UND3RGR0UND**

*"The Matrix has you..."*

---

Built with ❤️ and 1337 code
