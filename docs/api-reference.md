# REST API Reference

Base URL:
`/api`

## Authentication

### `POST /auth/register`
Registers a new user.

Request body:
```json
{
  "name": "Bima Prakoso",
  "email": "bima@example.com",
  "password": "Password123"
}
```

### `POST /auth/login`
Authenticates a user and sets HTTP-only JWT cookies.

### `POST /auth/refresh`
Refreshes access and refresh cookies from a valid refresh token cookie.

### `POST /auth/logout`
Clears authentication cookies.

### `GET /auth/me`
Returns the current authenticated user, role, and dashboard counters.

## Articles

### `GET /articles`
Query params:
- `search`
- `category`
- `sort=newest|oldest`

### `POST /articles`
Requires role: `AUTHOR` or above

Request body:
```json
{
  "title": "Masa Depan AI dalam Editorial Modern",
  "excerpt": "Bagaimana redaksi digital memanfaatkan AI...",
  "content": "<h2>...</h2>",
  "thumbnail": "https://example.com/image.jpg",
  "categoryId": "cuid",
  "magazineEditionId": "cuid",
  "tags": ["ai", "media"],
  "seoTitle": "SEO title",
  "seoDescription": "SEO description",
  "status": "REVIEW",
  "featured": true
}
```

### `PATCH /articles/:id`
Requires article owner, `MODERATOR`, or `ADMIN`.
Used for editing drafts, submitting review, and publishing workflow updates.

### `DELETE /articles/:id`
Requires article owner or `ADMIN`.

## Categories

### `GET /categories`
Returns all categories with article and edition counters.

### `POST /categories`
Requires role: `MODERATOR` or `ADMIN`.

## Editions

### `GET /editions`
Returns magazine editions with category, authors, and published articles.

### `POST /editions`
Requires role: `ADMIN`

Request body:
```json
{
  "title": "Edisi Februari 2026",
  "slug": "edisi-februari-2026",
  "description": "Issue summary...",
  "coverImage": "https://example.com/cover.jpg",
  "pdfUrl": "https://example.com/magazine.pdf",
  "status": "PUBLISHED",
  "releaseDate": "2026-02-14T00:00:00.000Z",
  "categoryId": "cuid",
  "tags": ["future", "design"],
  "featuredArticleIds": []
}
```

### `PATCH /editions/:id`
Requires role: `ADMIN`
Used for editing edition metadata, publishing state, cover, and PDF URL.

### `DELETE /editions/:id`
Requires role: `ADMIN`
Used for hard delete. In production, many teams prefer soft delete or archive-first workflow.

## Comments

### `GET /comments?articleId=<cuid>`
Returns article comments ordered by newest.

### `POST /comments`
Requires authenticated `USER` or above.

## Bookmarks

### `GET /bookmarks`
Returns current user bookmarks.

### `POST /bookmarks`
Stores a bookmark for the current user.

## Likes

### `POST /likes`
Requires authenticated `USER` or above.
Toggles like state for the current user and article.

## Dashboard

### `GET /dashboard/stats`
Returns:
- Total users
- Total articles
- Total views
- Most viewed article
- Most active author
- Download statistics

## Security Notes
- JWT access token is stored in HTTP-only cookies.
- Dashboard route is guarded in `src/middleware.ts`.
- Zod handles request validation.
- CSP, X-Frame-Options, rate limiting, and content type hardening are applied in middleware.
