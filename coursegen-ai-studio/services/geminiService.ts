import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Course } from "../types";

const apiKey = process.env.API_KEY || 'AIzaSyCYovQfx9WzHKmEwjkjHrM6yOJeRsyJ-Cc';
const ai = new GoogleGenAI({ apiKey });

// Schema for the Course Generation
const courseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    course: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        description: { type: Type.STRING },
        category: { type: Type.STRING },
        level: { type: Type.STRING },
        includeVideo: { type: Type.BOOLEAN },
        noOfChapters: { type: Type.NUMBER },
        bannerPrompt: { type: Type.STRING, description: "A prompt for a 3D format course banner." },
        chapters: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              chapterName: { type: Type.STRING },
              duration: { type: Type.STRING },
              topics: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              imagePrompt: { type: Type.STRING, description: "A prompt for a modern, flat-style 2D digital illustration." }
            },
            required: ["chapterName", "duration", "topics", "imagePrompt"]
          }
        }
      },
      required: ["name", "description", "category", "level", "chapters", "bannerPrompt"]
    }
  }
};

export const generateCoursePlan = async (topic: string, numChapters: number): Promise<Course> => {
  const prompt = `
    Generate a learning course for the topic: "${topic}" with ${numChapters} chapters.
    
    Make sure to follow these style guides for the 'imagePrompt' fields:
    - Create a modern, flat-style 2D digital illustration representing the chapter topic.
    - Include UI/UX elements such as mockup screens, text blocks, icons, buttons, and creative workspace tools.
    - Add symbolic elements related to the course, like sticky notes, design components, and visual aids.
    - Use a vibrant color palette (blues, purples, oranges) with a clean, professional look.
    - The illustration should feel creative, tech-savvy, and educational.
    
    For the 'bannerPrompt':
    - Create a prompt for a high-quality 3D format banner representing the entire course.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: courseSchema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response text");
    
    const data = JSON.parse(text);
    return data.course;
  } catch (error) {
    console.error("Error generating course:", error);
    throw error;
  }
};

export const generateImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: prompt,
    });
    
    // Find image part
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    throw new Error("No image generated");
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};

export const editImage = async (base64Image: string, prompt: string): Promise<string> => {
  try {
    // Extract base64 data and mime type
    const matches = base64Image.match(/^data:(.+);base64,(.+)$/);
    if (!matches) throw new Error("Invalid base64 image data");
    
    const mimeType = matches[1];
    const data = matches[2];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', // Nano Banana for editing
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: data
            }
          },
          { text: prompt }
        ]
      }
    });

    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    throw new Error("No edited image returned");
  } catch (error) {
    console.error("Error editing image:", error);
    throw error;
  }
};

export const chatWithTutor = async (history: { role: string; parts: { text: string }[] }[], message: string) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-pro-preview',
      history: history,
      config: {
        systemInstruction: "You are an expert AI Tutor. Be helpful, concise, and encouraging.",
      }
    });
    
    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat error:", error);
    throw error;
  }
};
