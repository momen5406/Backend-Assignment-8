// import dns from "dns";
// dns.setServers(["8.8.8.8", "8.8.4.4"]);

import express from "express";
import { connectDB } from "./database/connection.js";
import { booksRouter, collectionRouter, logsRouter } from "./modules/index.js";
const app = express();

connectDB();
app.use(express.json());
app.use("/collection", collectionRouter);
app.use("/books", booksRouter);
app.use("/logs", logsRouter);

const port = 3000;
app.listen(port, () => console.log(`Example app listening on port ${port}!`));
