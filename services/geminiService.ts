
import { GoogleGenAI, Type } from "@google/genai";
import { GestureState } from "../types";

const SYSTEM_INSTRUCTION = `
You are a precision hand-gesture analysis engine for a 3D interface.
Analyze the provided image frame and return a JSON object with:
1. "expansion": 0.0 to 1.0. 1.0 means fingers are fully splayed or hands are far apart. 0.0 means fingers are close.
2. "scale": 0.5 to 2.0. Based on hand proximity to camera. 2.0 is very close.
3. "rotation": 0 to 360. The roll angle of the primary hand (palm facing camera). 0 is vertical, 90 is horizontal.
4. "positionX": -5.0 to 5.0. Horizontal center of the hand(s) mapped to a coordinate system where 0 is center.
5. "positionY": -5.0 to 5.0. Vertical center of the hand(s) mapped to a coordinate system where 0 is center.
6. "isClosed": Boolean. True if the hand is a fist.
7. "handsDetected": Boolean. True if hands are visible.

Return ONLY the JSON.
`;

export class GeminiHandTracker {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  }

  async analyzeFrame(base64Image: string): Promise<GestureState | null> {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            parts: [
              { text: "Track hand position, rotation, and state." },
              {
                inlineData: {
                  mimeType: "image/jpeg",
                  data: base64Image
                }
              }
            ]
          }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              expansion: { type: Type.NUMBER },
              scale: { type: Type.NUMBER },
              rotation: { type: Type.NUMBER },
              positionX: { type: Type.NUMBER },
              positionY: { type: Type.NUMBER },
              isClosed: { type: Type.BOOLEAN },
              handsDetected: { type: Type.BOOLEAN }
            },
            required: ["expansion", "scale", "rotation", "positionX", "positionY", "isClosed", "handsDetected"]
          }
        }
      });

      const text = response.text;
      if (!text) return null;
      return JSON.parse(text) as GestureState;
    } catch (error) {
      console.error("Gemini tracking error:", error);
      return null;
    }
  }
}
