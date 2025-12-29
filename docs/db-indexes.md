# MongoDB Index Recommendations for Blog Performance

These indexes will improve query performance for the blog page, reduce scan time, and make sorting/counting faster.

## Recommended Indexes

- status + publishedAt (compound): great for queries that filter by status and sort by publishedAt.

  db.posts.createIndex({ status: 1, publishedAt: -1 })

- category: used when filtering by category.

  db.posts.createIndex({ category: 1 })

- views (descending): useful for trending/featured by popularity.

  db.posts.createIndex({ views: -1 })

- featured: quick lookup for admin-selected featured post.

  db.posts.createIndex({ featured: 1 })

- slug (unique): fast lookup for single post by slug.

  db.posts.createIndex({ slug: 1 }, { unique: true })

## Notes & Best Practices

- After adding indexes, monitor performance and index sizes. Only keep indexes that benefit your queries.
- For very large datasets or heavy read traffic, consider a Redis cache or a CDN for the HTML/API responses.
- If you use a managed DB (Atlas), enable slow query profiling and examine the query plan using `explain()` to ensure queries use the indexes.

## Example `explain()` usage

```js
db.posts.find({ status: 'published' }).sort({ publishedAt: -1 }).explain('executionStats')
```

This will show whether the query uses an index and how many documents were examined.
