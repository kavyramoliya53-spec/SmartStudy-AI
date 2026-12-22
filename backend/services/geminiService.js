
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
const getAIClient = () => {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error("Gemini API key is missing in .env file.");
    }

    return new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    });
};

// ===================================
// AI CHAT RESPONSE
// ===================================

export const generateAIResponse = async (prompt) => {
    const ai = getAIClient();

    const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL,
        contents: `You are SmartStudy AI, an educational assistant.

Explain concepts in simple language.
Use headings and examples.
Help students understand their subjects.

Student question: ${prompt}`
    });

    return response.text;
};

// ===================================
// AI STUDY NOTES GENERATOR
// ===================================

export const generateStudyNotes = async ({
    subject,
    topic,
    difficulty,
    length
}) => {
    const ai = getAIClient();

    const prompt = `
You are SmartStudy AI, an expert educational tutor.

Generate study notes using these details:

Subject: ${subject}
Topic: ${topic}
Difficulty: ${difficulty}
Notes Length: ${length}

Follow this structure:

1. Topic Introduction
2. Definition
3. Important Concepts
4. Detailed Explanation
5. Practical Examples
6. Advantages and Applications
7. Key Points to Remember
8. Short Revision Summary

Instructions:
- Use simple and clear English.
- Explain according to the selected difficulty.
- Include programming code examples when relevant.
- Use headings and bullet points.
- Make notes useful for student examinations.
`;

    const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL,
        contents: prompt
    });

    return response.text;
};


export const generateQuiz = async ({
    subject,
    topic,
    difficulty,
    questionCount
}) => {
    const ai = getAIClient();

    const prompt = `
You are SmartStudy AI, an expert quiz creator.

Create exactly ${questionCount} multiple-choice questions.

Subject: ${subject}
Topic: ${topic}
Difficulty: ${difficulty}

Requirements:
- Each question must have exactly 4 options.
- Options must be labeled A, B, C, D.
- Only one option must be correct.
- Include a short explanation for the correct answer.
- Questions must match the selected difficulty.
- Avoid duplicate questions.
- Make questions educational and accurate.

Return ONLY valid JSON in this exact format:
{
  "questions": [
    {
      "question": "Question text",
      "options": {
        "A": "Option A",
        "B": "Option B",
        "C": "Option C",
        "D": "Option D"
      },
      "correctAnswer": "A",
      "explanation": "Explanation of the correct answer"
    }
  ]
}

Do not include Markdown code fences or any text outside the JSON.
`;

    const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL,
        contents: prompt
    });

    let result = response.text.trim();

    // Remove Markdown code fences if the model adds them
    result = result
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/, "");

    const parsed = JSON.parse(result);

    if (
        !Array.isArray(parsed.questions) ||
        parsed.questions.length !== Number(questionCount)
    ) {
        throw new Error("AI returned an invalid quiz. Please try again.");
    }

    return parsed.questions;
};


export const generateSummary = async ({
    text,
    length
}) => {
    const ai = getAIClient();

    if (!text || text.trim().length < 20) {
        throw new Error("Please enter at least 20 characters.");
    }

    const prompt = `
You are SmartStudy AI, an expert educational summarizer.

Summarize the following text in simple and clear language.

Summary length: ${length}

Instructions:
- Keep the main ideas.
- Use clear headings and bullet points.
- Remove unnecessary information.
- Do not add facts that are not in the original text.
- Make the summary easy for students to understand.

Text:
${text}
`;

    const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL,
        contents: prompt
    });

    return response.text;
};


export const generateFlashcards = async ({
    subject,
    topic,
    difficulty,
    cardCount
}) => {
    const ai = getAIClient();

    const response = await generateWithRetry(ai, {
        model: process.env.GEMINI_MODEL,
        contents: `
You are SmartStudy AI, an educational assistant.

Create ${cardCount} study flashcards.

Subject: ${subject}
Topic: ${topic}
Difficulty: ${difficulty}

Return ONLY valid JSON in this format:
[
  {
    "question": "Question here",
    "answer": "Answer here"
  }
]

Rules:
- Create exactly ${cardCount} flashcards.
- Questions must be clear and educational.
- Answers must be accurate and easy to understand.
- Do not include markdown or explanations outside JSON.
`
    });

    let result = response.text.trim();

    // Remove Markdown code fences if returned
    result = result
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/, "");

    const flashcards = JSON.parse(result);

    if (!Array.isArray(flashcards)) {
        throw new Error("Invalid flashcards response from AI.");
    }

    return flashcards;
};


const generateWithRetry = async (ai, request, maxAttempts = 3) => {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            return await ai.models.generateContent(request);

        } catch (error) {
            const message = String(error.message || "");
            const status = String(
                error.status || error.code || error.statusCode || ""
            );

            const temporaryError =
                status.includes("503") ||
                status.includes("429") ||
                status.includes("UNAVAILABLE") ||
                status.includes("RESOURCE_EXHAUSTED") ||
                message.includes("high demand") ||
                message.includes("UNAVAILABLE") ||
                message.includes("RESOURCE_EXHAUSTED");

            if (!temporaryError || attempt === maxAttempts) {
                const finalError = new Error(
                    temporaryError
                        ? "Gemini AI is currently busy. Please try again in a few minutes."
                        : message
                );

                finalError.statusCode = temporaryError ? 503 : 500;
                throw finalError;
            }

            console.log(`Gemini retry attempt ${attempt + 1}...`);

            await new Promise(resolve =>
                setTimeout(resolve, attempt * 2000)
            );
        }
    }
};



export const generateStudyPlan = async ({
    subject,
    topics,
    examDate,
    hoursPerDay
}) => {
    const ai = getAIClient();

    const response = await generateWithRetry(ai, {
        model: process.env.GEMINI_MODEL,
        contents: `
You are SmartStudy AI, an expert study planner.

Create a practical study timetable for a student.

Subject: ${subject}
Topics: ${topics}
Exam Date: ${examDate}
Available study hours per day: ${hoursPerDay}

Return ONLY valid JSON in this format:

{
  "planTitle": "Study Plan",
  "totalDays": 7,
  "dailyPlan": [
    {
      "day": 1,
      "date": "YYYY-MM-DD",
      "topic": "Topic name",
      "tasks": [
        "Understand basic concepts",
        "Practice examples"
      ],
      "duration": "2 hours",
      "goal": "Complete basic concepts"
    }
  ]
}

Rules:
- Create a plan covering the available days until the exam.
- Distribute topics evenly.
- Include revision and practice sessions.
- Keep the daily workload within the available study hours.
- Use valid JSON only.
`
    });

    let result = response.text.trim();

    result = result
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/, "");

    const studyPlan = JSON.parse(result);

    if (!Array.isArray(studyPlan.dailyPlan)) {
        throw new Error("Invalid study plan response.");
    }

    return studyPlan;
};
