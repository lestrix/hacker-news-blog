import type {
  APIGatewayProxyEventV2,
  APIGatewayProxyResultV2,
  Context as LambdaContext,
} from "aws-lambda";
import type { Post } from "@hackernews/shared";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  PutCommand,
  GetCommand,
  DeleteCommand,
  ScanCommand,
  UpdateCommand,
} from "@aws-sdk/lib-dynamodb";

// DynamoDB setup
const client = new DynamoDBClient({});
const dynamodb = DynamoDBDocumentClient.from(client);
const TABLE_NAME = process.env.TABLE_NAME || "PostsTable";

// Helper: Generate UUID
const generateId = () => Math.random().toString(36).substring(2, 15);

// Helper: JSON response
const jsonResponse = (data: any, statusCode: number = 200) => ({
  statusCode,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
});

/**
 * Complete CRUD Lambda handler with extensive logging
 */
export const handler = async (
  event: APIGatewayProxyEventV2,
  context: LambdaContext
): Promise<APIGatewayProxyResultV2> => {
  console.log("=== LAMBDA INVOCATION START ===");
  console.log("Request ID:", context.awsRequestId);
  console.log("Path:", event.rawPath);
  console.log("Method:", event.requestContext?.http?.method);
  console.log("Headers:", JSON.stringify(event.headers));
  console.log("Body:", event.body);

  try {
    const path = event.rawPath || "/";
    const method = event.requestContext?.http?.method || "GET";

    // Health check
    if (path === "/health" && method === "GET") {
      console.log("Health check requested");

      // Get count from DynamoDB
      const scanResult = await dynamodb.send(new ScanCommand({
        TableName: TABLE_NAME,
        Select: "COUNT",
      }));

      return jsonResponse({
        status: "ok",
        timestamp: new Date().toISOString(),
        service: "post-api",
        postCount: scanResult.Count || 0,
      });
    }

    // GET /posts - List all posts
    if (path === "/posts" && method === "GET") {
      console.log("GET /posts - Scanning DynamoDB");

      const result = await dynamodb.send(new ScanCommand({
        TableName: TABLE_NAME,
      }));

      const postList = result.Items || [];
      console.log("GET /posts - Returning", postList.length, "posts");
      return jsonResponse(postList);
    }

    // POST /posts - Create new post
    if (path === "/posts" && method === "POST") {
      console.log("POST /posts - Creating new post");
      const body = event.body ? JSON.parse(event.body) : {};
      console.log("Request body:", body);

      if (!body.title || typeof body.title !== "string" || body.title.trim().length === 0) {
        console.error("Invalid title:", body.title);
        return jsonResponse({ error: "Title is required and must be a non-empty string" }, 400);
      }

      if (!body.content || typeof body.content !== "string" || body.content.trim().length === 0) {
        console.error("Invalid content:", body.content);
        return jsonResponse({ error: "Content is required and must be a non-empty string" }, 400);
      }

      if (!body.author || typeof body.author !== "string" || body.author.trim().length === 0) {
        console.error("Invalid author:", body.author);
        return jsonResponse({ error: "Author is required and must be a non-empty string" }, 400);
      }

      const id = generateId();
      const post = {
        id,
        title: body.title.trim(),
        content: body.content.trim(),
        author: body.author.trim(),
        tags: Array.isArray(body.tags) ? body.tags : [],
        published: body.published === true,
        createdAt: new Date().toISOString(),
      };

      await dynamodb.send(new PutCommand({
        TableName: TABLE_NAME,
        Item: post,
      }));

      console.log("Created post in DynamoDB:", post);
      return jsonResponse(post, 201);
    }

    // GET /posts/:id - Get single post
    const getPostMatch = path.match(/^\/posts\/([^/]+)$/);
    if (getPostMatch && method === "GET") {
      const id = getPostMatch[1];
      console.log("GET /posts/" + id);

      const result = await dynamodb.send(new GetCommand({
        TableName: TABLE_NAME,
        Key: { id },
      }));

      if (!result.Item) {
        console.error("Post not found in DynamoDB:", id);
        return jsonResponse({ error: `Post with id ${id} not found` }, 404);
      }

      console.log("Found post:", result.Item);
      return jsonResponse(result.Item);
    }

    // PATCH /posts/:id - Update post
    if (getPostMatch && method === "PATCH") {
      const id = getPostMatch[1];
      console.log("PATCH /posts/" + id);

      const body = event.body ? JSON.parse(event.body) : {};
      console.log("Update body:", body);

      // Validate input
      if (body.title !== undefined) {
        if (typeof body.title !== "string" || body.title.trim().length === 0) {
          console.error("Invalid title:", body.title);
          return jsonResponse({ error: "Title must be a non-empty string" }, 400);
        }
      }

      if (body.content !== undefined) {
        if (typeof body.content !== "string" || body.content.trim().length === 0) {
          console.error("Invalid content:", body.content);
          return jsonResponse({ error: "Content must be a non-empty string" }, 400);
        }
      }

      if (body.author !== undefined) {
        if (typeof body.author !== "string" || body.author.trim().length === 0) {
          console.error("Invalid author:", body.author);
          return jsonResponse({ error: "Author must be a non-empty string" }, 400);
        }
      }

      if (body.published !== undefined) {
        if (typeof body.published !== "boolean") {
          console.error("Invalid published:", body.published);
          return jsonResponse({ error: "Published must be a boolean" }, 400);
        }
      }

      // Build update expression
      const updateExpressions: string[] = ["#updatedAt = :updatedAt"];
      const expressionAttributeNames: Record<string, string> = { "#updatedAt": "updatedAt" };
      const expressionAttributeValues: Record<string, any> = { ":updatedAt": new Date().toISOString() };

      if (body.title !== undefined) {
        updateExpressions.push("#title = :title");
        expressionAttributeNames["#title"] = "title";
        expressionAttributeValues[":title"] = body.title.trim();
      }

      if (body.content !== undefined) {
        updateExpressions.push("#content = :content");
        expressionAttributeNames["#content"] = "content";
        expressionAttributeValues[":content"] = body.content.trim();
      }

      if (body.author !== undefined) {
        updateExpressions.push("#author = :author");
        expressionAttributeNames["#author"] = "author";
        expressionAttributeValues[":author"] = body.author.trim();
      }

      if (body.tags !== undefined) {
        updateExpressions.push("#tags = :tags");
        expressionAttributeNames["#tags"] = "tags";
        expressionAttributeValues[":tags"] = Array.isArray(body.tags) ? body.tags : [];
      }

      if (body.published !== undefined) {
        updateExpressions.push("#published = :published");
        expressionAttributeNames["#published"] = "published";
        expressionAttributeValues[":published"] = body.published;
      }

      if (updateExpressions.length === 1) {
        console.error("No valid fields to update");
        return jsonResponse({ error: "No valid fields to update" }, 400);
      }

      const result = await dynamodb.send(new UpdateCommand({
        TableName: TABLE_NAME,
        Key: { id },
        UpdateExpression: `SET ${updateExpressions.join(", ")}`,
        ExpressionAttributeNames: expressionAttributeNames,
        ExpressionAttributeValues: expressionAttributeValues,
        ReturnValues: "ALL_NEW",
      }));

      if (!result.Attributes) {
        console.error("Post not found in DynamoDB:", id);
        return jsonResponse({ error: `Post with id ${id} not found` }, 404);
      }

      console.log("Updated post in DynamoDB:", result.Attributes);
      return jsonResponse(result.Attributes);
    }

    // DELETE /posts/:id - Delete post
    if (getPostMatch && method === "DELETE") {
      const id = getPostMatch[1];
      console.log("DELETE /posts/" + id);

      // Check if post exists before deleting
      const getResult = await dynamodb.send(new GetCommand({
        TableName: TABLE_NAME,
        Key: { id },
      }));

      if (!getResult.Item) {
        console.error("Post not found in DynamoDB:", id);
        return jsonResponse({ error: `Post with id ${id} not found` }, 404);
      }

      await dynamodb.send(new DeleteCommand({
        TableName: TABLE_NAME,
        Key: { id },
      }));

      console.log("Deleted post from DynamoDB:", id);
      return jsonResponse(null, 204);
    }

    // OPTIONS - CORS preflight (handled by Lambda Function URL, but add fallback)
    if (method === "OPTIONS") {
      console.log("OPTIONS request for:", path);
      return { statusCode: 204, headers: {}, body: "" };
    }

    // 404 - Route not found
    console.error("Route not found:", method, path);
    return jsonResponse({
      error: "Not Found",
      message: `Route ${method} ${path} not found`,
      availableRoutes: [
        "GET /health",
        "GET /posts",
        "POST /posts",
        "GET /posts/:id",
        "PATCH /posts/:id",
        "DELETE /posts/:id",
      ],
    }, 404);

  } catch (error) {
    console.error("=== HANDLER ERROR ===");
    console.error("Error:", error);
    console.error("Stack:", error instanceof Error ? error.stack : "No stack trace");

    return jsonResponse({
      error: "Internal Server Error",
      message: error instanceof Error ? error.message : String(error),
      requestId: context.awsRequestId,
    }, 500);
  } finally {
    console.log("=== LAMBDA INVOCATION END ===");
  }
};
