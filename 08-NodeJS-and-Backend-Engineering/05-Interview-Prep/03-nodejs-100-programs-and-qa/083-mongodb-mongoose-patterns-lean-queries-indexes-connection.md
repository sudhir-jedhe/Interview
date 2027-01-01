# MongoDB & Mongoose Patterns: Lean Queries, Indexes & Connection Pooling

### 83. MongoDB & Mongoose Patterns: Lean Queries, Indexes & Connection Pooling

**Deep Dive:**
When using Mongoose in Node.js:

* **`.lean()` Optimization:** Standard `Model.find()` hydrates heavy Mongoose Document instances with change-tracking getters/setters and internal state (~3–5x higher memory and CPU overhead). Appending `.lean()` returns plain JavaScript objects directly from the BSON parser for read-only endpoints.
* **Connection Lifecycle:** Call `mongoose.connect()` once at boot (`maxPoolSize: 20`) and disable `autoIndex: false` in production so index builds do not lock collections during deployments.

```javascript
// mongoose-lean-query.mjs
import mongoose from "mongoose";

const articleSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  category: { type: String, index: true },
  views: { type: Number, default: 0 },
});

const Article = mongoose.model("Article", articleSchema);

export async function listArticlesByCategory(category, limit = 20) {
  // .lean() skips Mongoose document hydration for fast read-only JSON serialization
  return Article.find({ category })
    .select("slug category views -_id")
    .sort({ views: -1 })
    .limit(limit)
    .lean()
    .exec();
}

```

---

