# Run index creation

This project includes a helper script to create MongoDB indexes defined in Mongoose schemas.

Run locally (ensure `MONGODB_URI` is set in `.env.local`):

```bash
npm run create-indexes
```

What it does:
- Connects to the database using `MONGODB_URI`
- Calls `createIndexes()` on the `Post` and `Category` models
- Prints the existing indexes for verification

Notes:
- This is safe to run multiple times; `createIndexes()` will only create missing indexes.
- For production, run this in a maintenance window or as part of migrations if you prefer.
