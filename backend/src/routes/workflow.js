const express = require("express");
const { runWorkflowSchema } = require("../validation/workflowSchema");
const { validateBody } = require("../middleware/validate");
const { generateContextualAIResponse } = require("../services/openaiService");
const { getWeatherSummary } = require("../services/weatherService");
const { getTrendingRepos } = require("../services/githubService");
const { getTopHeadlines } = require("../services/newsService");
const { config } = require("../config");

const router = express.Router();

router.post(
  "/run-workflow",
  validateBody(runWorkflowSchema),
  async (req, res, next) => {
    try {
      const { prompt, action, location, count } = req.body;

      let apiResponse = "";
      let apiError = false;

      try {
        if (action === "weather") {
          apiResponse = await getWeatherSummary(
            location || config.DEFAULT_LOCATION
          );
        } else if (action === "github") {
          const repos = await getTrendingRepos(count || 5);
          apiResponse = repos.join("; ");
        } else if (action === "news") {
          const articles = await getTopHeadlines(count || 5);
          apiResponse = articles.join("; ");
        }
      } catch (apiErr) {
        console.error(`${action} API Error:`, apiErr.message);
        apiError = true;

        if (apiErr.message === "NEWS_API_INVALID_KEY") {
          apiResponse = "News API key is invalid or missing";
        } else if (apiErr.message === "NEWS_API_RATE_LIMIT") {
          apiResponse = "News API rate limit exceeded";
        } else if (apiErr.message === "NEWS_API_ERROR") {
          apiResponse = "Unable to fetch current news";
        } else {
          apiResponse = `Unable to fetch ${action} data`;
        }
      }

      const aiResponse = await generateContextualAIResponse(
        prompt,
        action,
        apiResponse,
        apiError
      );

      const finalResult = apiError
        ? `${aiResponse} (${apiResponse}) #${action}`
        : `${aiResponse} ${apiResponse} #${action}`;

      res.json({
        ai_response: aiResponse,
        api_response: apiResponse,
        final_result: finalResult,
        api_error: apiError,
      });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;
