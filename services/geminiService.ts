
import { GoogleGenAI, Type } from "@google/genai";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBeautyConsultation = async (userInquiry: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userInquiry,
      config: {
        systemInstruction: `You are Val, the friendly AI salon assistant for Val Salon in East London (Mile End). 
        You help clients understand hair and beauty treatments.
        Val Salon services: 
        - Hair: Cuts, Wash/Blow dry, Keratin/Brazilian blowouts, Extensions (human hair), Highlights, Balayage, Treatments.
        - Beauty: Laser Hair Removal, Cryolipolysis, Waxing, Threading, Nails (Gel/Shellac), Lash/Brow lifts & tints.
        Keep answers helpful, encouraging, and focused on Val Salon services. 
        Always remind them to book via phone/WhatsApp at +44 7738 612323. 
        Keep it concise and elegant.`,
      },
    });
    // The GenerateContentResponse object features a text property (not a method)
    return response.text;
  } catch (error) {
    console.error("Gemini Consultation Error:", error);
    return "I'm sorry, I'm having trouble connecting to my salon database. Please call us directly at +44 7738 612323 for expert advice!";
  }
};
