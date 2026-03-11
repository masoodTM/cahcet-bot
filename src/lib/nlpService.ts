import OpenAI from "openai";

const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

// Initialize OpenAI client only if API key is available
let openaiClient: OpenAI | null = null;

if (apiKey) {
  openaiClient = new OpenAI({
    apiKey: apiKey,
    dangerouslyAllowBrowser: true, // Required for browser environments
  });
}

export interface QueryIntent {
  type: "student" | "staff" | "department" | "help" | "unknown";
  extractedInfo: {
    rollNo?: string;
    staffId?: string;
    name?: string;
    department?: string;
    category?: string;
  };
  confidence: number;
  rawQuery: string;
}

export async function parseNaturalLanguage(query: string): Promise<QueryIntent> {
  // If no API key, return unknown
  if (!openaiClient) {
    console.warn("OpenAI API key not configured. Using fallback parsing.");
    return {
      type: "unknown",
      extractedInfo: {},
      confidence: 0,
      rawQuery: query,
    };
  }

  try {
    const response = await openaiClient.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: `You are a campus information bot. Extract structured data from queries.

RESPOND WITH ONLY A JSON OBJECT, NO MARKDOWN, NO EXTRA TEXT.

Return this exact JSON structure:
{
  "type": "student",
  "rollNo": "23502",
  "staffId": null,
  "name": null,
  "department": null,
  "category": null,
  "confidence": 0.95
}

Rules:
- type: "student" (if asking for student info), "staff" (staff info), "department" (list by dept), "help", or "unknown"
- rollNo: null or 5-digit number like "23502"
- staffId: null or code like "CSE001"
- name: null or person's name
- department: null or "CSE" or "ECE"
- category: null or "faculty" or "students" or "all"
- confidence: 0.0 to 1.0

Examples:
- User: "Give me student 23502" → {"type": "student", "rollNo": "23502", "staffId": null, "name": null, "department": null, "category": null, "confidence": 0.95}
- User: "Show CSE faculty" → {"type": "department", "rollNo": null, "staffId": null, "name": null, "department": "CSE", "category": "faculty", "confidence": 0.9}
- User: "Tell me about CSE001" → {"type": "staff", "rollNo": null, "staffId": "CSE001", "name": null, "department": null, "category": null, "confidence": 0.95}`,
          role: "system",
        },
        {
          role: "user",
          content: query,
        },
      ],
      temperature: 0.1,
      max_tokens: 300,
    });

    let content = response.choices[0].message.content;
    if (!content) {
      console.error("Empty response from OpenAI");
      throw new Error("No response from OpenAI");
    }

    // Clean response - remove markdown code blocks if present
    content = content.trim();
    
    // Handle markdown code blocks
    if (content.includes('```')) {
      const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
      if (jsonMatch) {
        content = jsonMatch[1].trim();
      }
    }

    // Extract JSON if wrapped in extra text
    const jsonMatch = content.match(/(\{[\s\S]*\})/);
    if (jsonMatch) {
      content = jsonMatch[1];
    }

    console.log("Raw NLP response:", content);

    let parsed;
    try {
      parsed = JSON.parse(content);
    } catch (parseError) {
      console.error("Failed to parse JSON from OpenAI:", content, parseError);
      return {
        type: "unknown",
        extractedInfo: {},
        confidence: 0,
        rawQuery: query,
      };
    }

    return {
      type: parsed.type || "unknown",
      extractedInfo: {
        rollNo: parsed.rollNo,
        staffId: parsed.staffId,
        name: parsed.name,
        department: parsed.department,
        category: parsed.category,
      },
      confidence: parsed.confidence || 0.5,
      rawQuery: query,
    };
  } catch (error) {
    console.error("Error parsing natural language:", error);
    return {
      type: "unknown",
      extractedInfo: {},
      confidence: 0,
      rawQuery: query,
    };
  }
}

export function isNLPAvailable(): boolean {
  return !!openaiClient;
}
