import * as z from "zod";

export const reviewSchema = z.object({
  score: z.number().int().min(0).max(100),

  verdict: z.enum([
    "paw_approved",
    "good_boy",
    "needs_training",
    "bad_human",
    "kennel_the_pr",
  ]),

  summary: z.string(),

  metrics: z.object({
    correctness: z.number().int().min(0).max(100),
    security: z.number().int().min(0).max(100),
    performance: z.number().int().min(0).max(100),
    maintainability: z.number().int().min(0).max(100),
    readability: z.number().int().min(0).max(100),
    architecture: z.number().int().min(0).max(100),
  }),

  issues: z.array(
    z.object({
      severity: z.enum([
        "critical",
        "high",
        "medium",
        "low",
      ]),

      category: z.enum([
        "security",
        "correctness",
        "performance",
        "maintainability",
        "readability",
        "architecture",
        "code_smell",
      ]),

      line: z.number().int().min(0),

      title: z.string(),

      explanation: z.string(),

      suggestion: z.string(),

      code_fix: z.string(),
    })
  ),

  positives: z.array(
    z.object({
      category: z.string(),
      title: z.string(),
      explanation: z.string(),
    })
  ),
});

export const reviewJsonSchema = {
  type: "object",

  properties: {
    score: {
      type: "integer",
      minimum: 0,
      maximum: 100,
      description: "Overall code quality score from 0 to 100",
    },

    verdict: {
      type: "string",
      enum: [
        "paw_approved",
        "good_boy",
        "needs_training",
        "bad_human",
        "kennel_the_pr",
      ],
    },

    summary: {
      type: "string",
      description: "Short professional summary of the review",
    },

    metrics: {
      type: "object",

      properties: {
        correctness: {
          type: "integer",
          minimum: 0,
          maximum: 100,
        },

        security: {
          type: "integer",
          minimum: 0,
          maximum: 100,
        },

        performance: {
          type: "integer",
          minimum: 0,
          maximum: 100,
        },

        maintainability: {
          type: "integer",
          minimum: 0,
          maximum: 100,
        },

        readability: {
          type: "integer",
          minimum: 0,
          maximum: 100,
        },

        architecture: {
          type: "integer",
          minimum: 0,
          maximum: 100,
        },
      },

      required: [
        "correctness",
        "security",
        "performance",
        "maintainability",
        "readability",
        "architecture",
      ],
    },

    issues: {
      type: "array",

      items: {
        type: "object",

        properties: {
          severity: {
            type: "string",
            enum: [
              "critical",
              "high",
              "medium",
              "low",
            ],
          },

          category: {
            type: "string",
            enum: [
              "security",
              "correctness",
              "performance",
              "maintainability",
              "readability",
              "architecture",
              "code_smell",
            ],
          },

          line: {
            type: "integer",
            minimum: 0,
          },

          title: {
            type: "string",
          },

          explanation: {
            type: "string",
          },

          suggestion: {
            type: "string",
          },

          code_fix: {
            type: "string",
          },
        },

        required: [
          "severity",
          "category",
          "line",
          "title",
          "explanation",
          "suggestion",
          "code_fix",
        ],
      },
    },

    positives: {
      type: "array",

      items: {
        type: "object",

        properties: {
          category: {
            type: "string",
          },

          title: {
            type: "string",
          },

          explanation: {
            type: "string",
          },
        },

        required: [
          "category",
          "title",
          "explanation",
        ],
      },
    },
  },

  required: [
    "score",
    "verdict",
    "summary",
    "metrics",
    "issues",
    "positives",
  ],
} as const;