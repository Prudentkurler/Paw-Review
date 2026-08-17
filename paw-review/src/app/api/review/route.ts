import { GoogleGenAI } from "@google/genai";

import {
  reviewJsonSchema,
  reviewSchema,
} from "@/lib/review-schema";

export async function POST(request: Request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        {
          error: "GEMINI_API_KEY is not configured",
        },
        {
          status: 500,
        }
      );
    }

    const body = await request.json();

    const code =
      typeof body.code === "string"
        ? body.code.trim()
        : "";

    const language =
      typeof body.language === "string"
        ? body.language
        : "unknown";

    if (!code) {
      return Response.json(
        {
          error: "Code is required",
        },
        {
          status: 400,
        }
      );
    }

    // Prevent enormous submissions for now.
    if (code.length > 50_000) {
      return Response.json(
        {
          error: "Code is too large for this review",
        },
        {
          status: 413,
        }
      );
    }

    const numberedCode = code
      .split("\n")
      .map((line: string, index: number) => {
        return `${index + 1}: ${line}`;
      })
      .join("\n");

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const interaction =
      await ai.interactions.create({
        model: "gemini-3.6-flash",

        // Important for code privacy.
        store: false,

        system_instruction: `
You are the technical analysis engine for an application called Paw Review.

You are an expert software engineer performing rigorous code review.

Your job is to identify real problems and good engineering practices.

Inspect the submitted code for:

- correctness
- security vulnerabilities
- performance problems
- maintainability
- readability
- architecture and design
- code smells

Rules:

1. Never invent vulnerabilities simply to produce findings.
2. If there are no issues in a category, do not fabricate one.
3. Use the provided line numbers.
4. Keep explanations concise but technically useful.
5. Suggested fixes must preserve the programmer's likely intent.
6. Do not use dog jokes or dog personalities.
7. This stage is strictly the professional technical analysis.
8. Scores must reflect the actual quality of the code.
9. Scores and metric values must be between 0 and 100.
10. Use line 0 when an observation applies to the whole snippet.
`,

        input: `
Review the following source code.

Language:
${language}

SOURCE CODE:

${numberedCode}
`,

        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: reviewJsonSchema,
        },
      });

    if (!interaction.output_text) {
      throw new Error(
        "Gemini returned no review output"
      );
    }

    const json = JSON.parse(
      interaction.output_text
    );

    const review = reviewSchema.parse(json);

    return Response.json(review);
  } catch (error) {
    console.error(
      "Paw Review API error:",
      error
    );

    return Response.json(
      {
        error: "Unable to review code",
      },
      {
        status: 500,
      }
    );
  }
}