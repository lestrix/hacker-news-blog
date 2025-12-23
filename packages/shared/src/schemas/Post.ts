import { Schema as S } from "effect";

/**
 * Post entity schema
 * Used for both database storage and API responses
 */
export const Post = S.Struct({
  id: S.String.pipe(S.minLength(1)),
  title: S.String.pipe(S.minLength(1), S.maxLength(200)),
  content: S.String.pipe(S.minLength(1)),
  author: S.String.pipe(S.minLength(1), S.maxLength(100)),
  tags: S.Array(S.String).pipe(S.maxItems(10)),
  published: S.Boolean,
  createdAt: S.String, // ISO 8601 date string
  updatedAt: S.optional(S.String), // ISO 8601 date string
});

export type Post = S.Schema.Type<typeof Post>;

/**
 * CreatePostInput - for POST /posts
 * No id or createdAt (server-generated)
 */
export const CreatePostInput = S.Struct({
  title: S.String.pipe(S.minLength(1), S.maxLength(200)),
  content: S.String.pipe(S.minLength(1)),
  author: S.String.pipe(S.minLength(1), S.maxLength(100)),
  tags: S.optional(S.Array(S.String).pipe(S.maxItems(10))).pipe(S.withDecodingDefault(() => [])),
  published: S.optional(S.Boolean).pipe(S.withDecodingDefault(() => false)),
});

export type CreatePostInput = Omit<S.Schema.Type<typeof CreatePostInput>, 'tags' | 'published'> & {
  tags?: string[];
  published?: boolean;
};

/**
 * UpdatePostInput - for PATCH /posts/:id
 * All fields optional for partial updates
 */
export const UpdatePostInput = S.partial(
  S.Struct({
    title: S.String.pipe(S.minLength(1), S.maxLength(200)),
    content: S.String.pipe(S.minLength(1)),
    author: S.String.pipe(S.minLength(1), S.maxLength(100)),
    tags: S.Array(S.String).pipe(S.maxItems(10)),
    published: S.Boolean,
  })
);

export type UpdatePostInput = S.Schema.Type<typeof UpdatePostInput>;

/**
 * API Response wrappers
 */
export const PostListResponse = S.Array(Post);
export type PostListResponse = S.Schema.Type<typeof PostListResponse>;

export const ErrorResponse = S.Struct({
  error: S.String,
  details: S.optional(S.Unknown),
});
export type ErrorResponse = S.Schema.Type<typeof ErrorResponse>;
