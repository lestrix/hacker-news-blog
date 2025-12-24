/// <reference path="./.sst/platform/config.d.ts" />

/**
 * SST Infrastructure Configuration
 *
 * This defines:
 * - Lambda function (backend API)
 * - Static site (frontend SPA)
 * - Environment-specific settings
 */
export default $config({
  app(input) {
    return {
      name: "h4ckrnew5",
      removal: input.stage === "production" ? "retain" : "remove",
      home: "aws",
      providers: {
        aws: {
          region: "eu-central-1",
        },
      },
      tags: {
        project: "h4ckrnew5",
        env: input.stage,
      },
    };
  },

  async run() {
    const table = new sst.aws.Dynamo("PostsTable", {
      fields: { id: "string" },
      primaryIndex: { hashKey: "id" },
    });

    const api = new sst.aws.Function("Api", {
      handler: "../apps/backend/src/index.handler",
      runtime: "nodejs20.x",
      timeout: "30 seconds",
      memory: "1024 MB",
      url: {
        authorization: "none",
        cors: true,
      },
      link: [table],
      environment: {
        NODE_ENV: $app.stage,
        TABLE_NAME: table.name,
      },
    });

    const frontend = new sst.aws.StaticSite("Frontend", {
      path: "../apps/frontend",
      build: {
        command: "pnpm run build",
        output: "dist",
      },
      environment: {
        VITE_API_URL: api.url,
      },
      domain: {
        name: "h4ckrnew5.com",
        aliases: ["www.h4ckrnew5.com"],
      },
    });

    return {
      api: api.url,
      frontend: frontend.url,
    };
  },
});
