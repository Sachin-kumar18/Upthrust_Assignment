const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const { config } = require("./src/config");
const workflowRoute = require("./src/routes/workflow");
const { errorHandler } = require("./src/middleware/errorHandler");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "8kb" }));

app.use(rateLimit({ windowMs: 60_000, max: 60 }));

// Routes
app.use(workflowRoute);

// Error handler
app.use(errorHandler);

app.listen(config.PORT, () =>
  console.log(` Server running on port ${config.PORT}`)
);
