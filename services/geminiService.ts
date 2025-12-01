import { GoogleGenAI, Type } from "@google/genai";
import { Table, AIQueryResponse } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to format schema for the prompt
const formatSchema = (tables: Table[]): string => {
  return tables.map(t => {
    const cols = t.columns.map(c => `${c.name} (${c.type})`).join(', ');
    return `Table: ${t.name}\nColumns: ${cols}`;
  }).join('\n\n');
};

export const generateSqlFromText = async (
  prompt: string,
  tables: Table[]
): Promise<AIQueryResponse> => {
  const schemaContext = formatSchema(tables);
  
  const systemInstruction = `
    You are an expert SQL database engineer. 
    Your task is to translate natural language queries into standard SQL queries based on the provided schema.
    
    Rules:
    1. Return ONLY valid SQL.
    2. Do not explain unless asked, but provide a brief 1-sentence explanation in the JSON output.
    3. Use standard SQL syntax (SQLite/PostgreSQL compatible).
    4. If the request is impossible based on the schema, return a comment starting with -- explaining why.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Schema:\n${schemaContext}\n\nUser Request: ${prompt}`,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                sql: { type: Type.STRING },
                explanation: { type: Type.STRING }
            },
            required: ['sql', 'explanation']
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AIQueryResponse;
  } catch (error) {
    console.error("AI Error:", error);
    return {
      sql: "-- Error generating query",
      explanation: "Failed to communicate with AI service."
    };
  }
};

export const explainQueryResult = async (
  query: string,
  resultCount: number,
  sampleRows: any[]
): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        Query: ${query}
        Result Count: ${resultCount}
        Sample Data: ${JSON.stringify(sampleRows)}
        
        Provide a very brief (max 2 sentences) business insight based on this data.
      `
    });
    return response.text || "No insights available.";
  } catch (e) {
    return "Could not generate insights.";
  }
};
