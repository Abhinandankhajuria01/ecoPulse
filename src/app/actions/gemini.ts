"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export async function askAICoach(history: { role: string; content: string }[], newMessage: string) {
  if (!apiKey || apiKey === "PASTE_YOUR_GEMINI_API_KEY_HERE") {
    return "Error: Missing API Key. Please configure GEMINI_API_KEY in .env.local";
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const chatHistory = history.map(msg => ({
      role: msg.role === "ai" ? "model" : "user",
      parts: [{ text: msg.content }]
    }));

    const chat = model.startChat({
      history: chatHistory,
      systemInstruction: "You are the EcoPulse Sustainability Advisor. Provide practical, concise, and scientifically grounded recommendations to help users reduce their environmental footprint."
    });

    const result = await chat.sendMessage(newMessage);
    return result.response.text();
  } catch {
    return "Unable to establish advisory service connection at this moment. Please try again shortly.";
  }
}

export async function parseLogActivity(input: string) {
  if (!apiKey || apiKey === "PASTE_YOUR_GEMINI_API_KEY_HERE") {
    throw new Error("Missing API Key configuration");
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const prompt = `
    Analyze the user's input and extract carbon footprint activity data.
    Return ONLY a valid JSON object with the following fields:
    - category: string (e.g. "Transportation", "Food", "Energy", "Shopping", "Waste")
    - amount: number (estimated kg CO2 equivalent)
    - unit: string (always "kg CO₂")
    
    Input: "${input}"
    JSON output:
    `;

    const result = await model.generateContent(prompt);
    let textResponse = result.response.text().trim();
    
    if (textResponse.startsWith("```json")) {
      textResponse = textResponse.replace(/```json/g, "").replace(/```/g, "").trim();
    } else if (textResponse.startsWith("```")) {
      textResponse = textResponse.replace(/```/g, "").trim();
    }

    const parsed = JSON.parse(textResponse);
    return {
      category: parsed.category || "General",
      amount: parsed.amount || 0,
      unit: "kg CO₂"
    };
  } catch {
    return { category: "Activity", amount: 1.5, unit: "kg CO₂" };
  }
}

export async function simulateFutureScenario(scenario: string) {
  if (!apiKey || apiKey === "PASTE_YOUR_GEMINI_API_KEY_HERE") {
    throw new Error("Missing API Key configuration");
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const prompt = `
    Analyze the following hypothetical lifestyle change scenario and estimate the annual environmental impact.
    Return ONLY a valid JSON object with the following fields:
    - savings: number (Estimated annual savings in kg CO2)
    - trees: number (Equivalent number of trees planted)
    - km: number (Equivalent car travel avoided in kilometers)
    - kwh: number (Equivalent electricity saved in kWh)
    
    Scenario: "${scenario}"
    JSON output:
    `;

    const result = await model.generateContent(prompt);
    let textResponse = result.response.text().trim();
    
    if (textResponse.startsWith("```json")) {
      textResponse = textResponse.replace(/```json/g, "").replace(/```/g, "").trim();
    } else if (textResponse.startsWith("```")) {
      textResponse = textResponse.replace(/```/g, "").trim();
    }

    const parsed = JSON.parse(textResponse);
    return {
      savings: parsed.savings || 0,
      trees: parsed.trees || 0,
      km: parsed.km || 0,
      kwh: parsed.kwh || 0
    };
  } catch {
    throw new Error("Failed to compute scenario impact metrics.");
  }
}

export async function extractUploadData(base64Data: string, mimeType: string) {
  if (!apiKey || apiKey === "PASTE_YOUR_GEMINI_API_KEY_HERE") {
    throw new Error("Missing API Key configuration");
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const prompt = `
    Analyze this uploaded document (receipt, utility bill, etc.).
    Extract the relevant carbon or energy data and estimate the emissions.
    Return ONLY a valid JSON object with the following fields:
    - provider: string (Name of the store or utility provider)
    - amount: number (e.g. Energy consumption in kWh, or total cost if receipt)
    - emissions: number (Estimated kg CO2 emissions from this bill/receipt)
    - period: string (Date or billing period)
    
    JSON output:
    `;

    const imagePart = {
      inlineData: {
        data: base64Data,
        mimeType
      }
    };

    const result = await model.generateContent([prompt, imagePart]);
    let textResponse = result.response.text().trim();
    
    if (textResponse.startsWith("```json")) {
      textResponse = textResponse.replace(/```json/g, "").replace(/```/g, "").trim();
    } else if (textResponse.startsWith("```")) {
      textResponse = textResponse.replace(/```/g, "").trim();
    }

    const parsed = JSON.parse(textResponse);
    return {
      provider: parsed.provider || "Unknown Provider",
      amount: parsed.amount || 0,
      emissions: parsed.emissions || 0,
      period: parsed.period || "Unknown Date"
    };
  } catch {
    throw new Error("Failed to extract structured metrics from document.");
  }
}
