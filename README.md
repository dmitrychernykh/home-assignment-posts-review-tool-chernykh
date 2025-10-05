# Posts Review Tool

A full-stack TypeScript application for reviewing flagged social media posts. Built with a monorepo
structure using shared types between backend and frontend.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation & Running

1. **Install dependencies:**

```bash
npm run install:all
```

2. **Build shared package:**

```bash
npm run build --workspace=packages/shared
```

3. **Start the application:**

```bash
npm run dev
```

This will start:

- **Backend server** on http://localhost:3001
- **Frontend development server** on http://localhost:3000

### Individual Services

**Backend only:**

```bash
npm run dev:backend
```

**Frontend only:**

```bash
npm run dev:frontend
```

## 📖 Usage

1. Open http://localhost:3000 in your browser
2. Use the filter controls to filter posts by:
   - Status (FLAGGED, UNDER_REVIEW, DISMISSED)
   - Platform (Twitter, Facebook, Instagram, etc.)
   - Tags (comma-separated)
   - Text search
3. Click on status dropdowns to change post status
4. Click on tags to remove them, or click "+ Add" to add new tags
5. Use pagination controls to navigate through results
6. All changes are reflected in the URL for bookmarking and sharing

## 🏗️ Architecture

- **Monorepo**: Shared types package with separate backend and frontend apps
- **Backend**: Node.js + Express + TypeScript with repository pattern
- **Frontend**: React + TypeScript + Vite with URL-driven state management
- **Data**: JSON file loaded into memory (changes reset on restart)

## ✨ Features

- View flagged posts in a table format
- Filter by status, platform, tag, and text search
- Update post status inline
- Add/remove tags inline
- Pagination with configurable page sizes
- URL-based state management (deep linking, browser back/forward support)
- Real-time updates with optimistic UI

## 📁 Project Structure

```
posts-review-tool/
├── packages/
│   └── shared/              # Shared DTOs and types
├── apps/
│   ├── backend/             # Express API server
│   └── frontend/            # React application
├── data/
│   └── posts.json           # Sample data source
├── package.json             # Root workspace configuration
└── README.md
```

## 🔌 API Endpoints

- `GET /posts` - List posts with filtering and pagination
- `PATCH /posts/:id/status` - Update post status
- `POST /posts/:id/tags` - Add tag to post
- `DELETE /posts/:id/tags/:tag` - Remove tag from post

## 🔗 URL Parameters

The frontend uses URL parameters for state management:

- `status` - Filter by status (supports `not:` prefix for negative filtering)
- `platform` - Filter by platform (supports `not:` prefix)
- `tag` - Filter by tags (comma-separated)
- `search` - Text search
- `page` - Page number (default: 1)
- `size` - Page size (default: 20)
- `sort` - Sort field (prefix with `-` for descending)

Example: `/posts?status=FLAGGED&platform=twitter&tag=spam,fraud&page=1&size=20&sort=-createdAt`

## Data Source

The application uses `data/posts.json` as the data source. This file contains sample posts with the
following structure:

```json
{
  "id": 1,
  "platform": "twitter",
  "text": "Post content...",
  "status": "FLAGGED",
  "tags": ["politics"],
  "created_at": "2025-08-01T10:15:00Z"
}
```

## Assumptions Made

1. **Data Persistence**: Data is stored in memory and resets on server restart (as requested)
2. **Authentication**: No authentication required (as specified)
3. **Status Values**: Limited to FLAGGED, UNDER_REVIEW, DISMISSED
4. **Platforms**: Twitter, Facebook, Instagram, TikTok, Reddit, Telegram
5. **URL State**: All filtering and pagination state is managed via URL parameters
6. **Styling**: Minimal but functional styling using BEM methodology
7. **Error Handling**: Basic error handling with user-friendly messages
8. **Responsive**: Basic responsive design for different screen sizes

## Development Notes

- The repository pattern allows easy switching from JSON to database
- Shared types ensure type safety between frontend and backend
- URL-driven state enables deep linking and browser navigation
- React Query handles caching and optimistic updates
- All API calls are properly typed with shared interfaces

## Troubleshooting

If you encounter issues:

1. Ensure all dependencies are installed: `npm run install:all`
2. Build the shared package: `npm run build --workspace=packages/shared`
3. Check that both servers are running on the correct ports
4. Verify the data file exists at `data/posts.json`
5. Check browser console for any frontend errors
6. Check backend console for any server errors
