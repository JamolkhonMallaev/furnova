// @ts-ignore
import express from "express";
import path from "path";
import router from "./router";
import routerAdmin from "./router-admin"; // @ts-ignore
import morgan from "morgan"; // @ts-ignore
import cookieParser from "cookie-parser";
import { MORGAN_FORMAT } from "./libs/config";
// @ts-ignore
import session from "express-session"; // @ts-ignore
import ConnectMongoDB from "connect-mongodb-session";
import { T } from "./libs/types/common"; // @ts-ignore
import cors from "cors";

const MongoDBStore = ConnectMongoDB(session);

const store = new MongoDBStore({
  uri: String(process.env.MONGO_URL),
  collection: "sessions",
});

// 1. Entrance
const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static("./uploads"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
  cors({
    credentials: true,
    origin: true,
  }),
);
app.use(cookieParser());
app.use(morgan(MORGAN_FORMAT));

// 2. Sessions
app.use(
  session({
    secret: String(process.env.SESSION_SECRET),
    cookie: {
      maxAge: 1000 * 3600 * 6, // 6 hours
    },
    store: store,
    resave: true,
    saveUninitialized: true,
  }),
);
// @ts-ignore
app.use((req, res, next) => {
  const sessionInstance = req.session as T;
  res.locals.customer = sessionInstance.customer;
  next();
});

// 3. Views
// BSSR: ejs
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// 4. Routers
app.use("/admin", routerAdmin); // BSSR
app.use("/", router); // SPA

export default app;
