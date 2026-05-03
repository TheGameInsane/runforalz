import "reflect-metadata";
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { buildSchema } from "type-graphql";
import { AppDataSource } from "./data-source";
import { AuthResolver } from "./resolvers/AuthResolver";
import { AdminResolver } from "./resolvers/AdminResolver";
import { verifyToken, verifyAdminToken } from "./utils/auth";
import cookieParser from "cookie-parser";

const main = async () => {
  await AppDataSource.initialize();

  const app = express();

  const apolloServer = new ApolloServer({ schema : await buildSchema({
    resolvers: [AuthResolver],
  }) });
  await apolloServer.start();

  const adminServer = new ApolloServer({
    schema: await buildSchema({
      resolvers: [AdminResolver],
    }),
  });
  await adminServer.start();

  app.use(
    "/graphql",
    cors<cors.CorsRequest>({
      origin: "http://localhost:5173",
      credentials: true,
    }),
    cookieParser(),
    express.json(),
    expressMiddleware(apolloServer, {
      context: async ({ req, res }) => {
        const token = req.cookies?.token;
        const adminToken = req.cookies?.adminToken;
        const user = token ? await verifyToken(token).catch(() => null) : null;
        const admin = adminToken ? await verifyAdminToken(adminToken).catch(() => null) : null;
        return { user, admin, res };
      }
    }),
  );

  app.use(
    "/admin",
    cors<cors.CorsRequest>({
      origin: "http://localhost:5174",
      credentials: true,
    }),
    cookieParser(),
    express.json(),
    expressMiddleware(adminServer, {
      context: async ({ req, res }) => {
        const adminToken = req.cookies?.adminToken;
        const admin = adminToken ? await verifyAdminToken(adminToken).catch(() => null) : null;
        return { admin, res };
      }
    }),
  );


  app.listen(3000, () => {
    console.log("running on port 3000");
  });
};

main().catch((err) => console.log(err));
