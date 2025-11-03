# Top 10 Hacker News Articles

A minimal React + TypeScript app that displays the top 10 articles from [Hacker News](https://news.ycombinator.com/) using the Hacker News API and React Query.

## Features

- Fetches top story IDs from Hacker News
- Displays the top 10 articles with:
  - Title (linked if `url` is available)
  - Score
  - Author
- Handles loading and error states
- Responsive, card-style UI
- Clean architecture with custom hooks and reusable components

## Tech Stack

- React
- TypeScript
- Vite
- React Query (@tanstack/react-query)
- CSS Modules

## Folder Structure

```
src/
├── api/                # Raw API calls
│   └── hackerNewsApi.ts
├── hooks/              # React Query data hooks
│   ├── useTopStoryIds.ts
│   └── useTopArticles.ts
├── components/
│   ├── TopArticles.tsx
│   └── ArticleItem.tsx
├── styles/
│   ├── ArticleItem.css
│   └── TopArticles.css (optional)
└── types/
    └── apiTypes.ts
```

## Getting Started

1. Clone the repo:
   ```
   git clone https://github.com/yourusername/hacker-news-top-10.git
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Run the development server:
   ```
   npm run dev
   ```

4. Open in browser:
   ```
   http://localhost:5173
   ```

## API Reference

- Top story IDs: `https://hacker-news.firebaseio.com/v0/topstories.json`
- Single story by ID: `https://hacker-news.firebaseio.com/v0/item/{id}.json`