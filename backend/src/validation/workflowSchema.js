const Joi = require("joi");

exports.runWorkflowSchema = Joi.object({
  prompt: Joi.string().required(),
  action: Joi.string().valid("weather", "github", "news").required(),
  location: Joi.string(),
  count: Joi.number().min(1).max(20),
});
