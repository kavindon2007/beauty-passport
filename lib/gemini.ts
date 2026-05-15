// lib/gemini.ts

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

export async function generateTodayRecommendation(profile: any, recentVisits: any[]) {
  const systemInstruction = "You are a professional beauty advisor for Naturals salon chain in India. You give specific, actionable, warm recommendations. Always respond in valid JSON only.";
  
  const prompt = `
    Customer Profile:
    Name: ${profile.full_name}
    Skin Tags: ${profile.skin_tags?.join(', ')}
    Hair Tags: ${profile.hair_tags?.join(', ')}
    Lifestyle: ${profile.lifestyle_tags?.join(', ')}
    Last 3 visits: ${JSON.stringify(recentVisits.slice(0, 3))}
    
    Generate a JSON response with this exact structure:
    {
      "todays_picks": [
        {"title": "string", "duration": "string", "description": "string", "price_range": "string"},
        {"title": "string", "duration": "string", "description": "string", "price_range": "string"}
      ],
      "home_care_tips": ["string", "string", "string"],
      "next_steps": [
        {"product": "string", "reason": "string"},
        {"product": "string", "reason": "string"}
      ],
      "why_these_picks": "string"
    }
  `;

  return callGemini(prompt, systemInstruction);
}

export async function generateBeautyJourney(profile: any, visitHistory: any[]) {
  const systemInstruction = "You are an expert beauty consultant. Create a long-term 6-month roadmap. Respond in JSON only.";
  
  const prompt = `
    Generate a 6-month roadmap for:
    Profile: ${JSON.stringify(profile)}
    History: ${JSON.stringify(visitHistory)}

    {
      "months": [
        {"month": "string", "focus": "string", "service": "string", "home_care": "string", "goal": "string"}
      ],
      "overall_goal": "string",
      "current_progress_percent": number
    }
  `;

  return callGemini(prompt, systemInstruction);
}

export async function generateDetailedReport(profile: any) {
  const systemInstruction = "Generate a detailed skin and hair analysis report in JSON.";
  const prompt = `Analyze this profile: ${JSON.stringify(profile)}`;
  
  return callGemini(prompt, systemInstruction);
}

async function callGemini(prompt: string, systemInstruction: string) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        system_instruction: { parts: [{ text: systemInstruction }] },
        generationConfig: {
          responseMimeType: "application/json"
        }
      })
    });

    const data = await response.json();
    if (data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
      return JSON.parse(data.candidates[0].content.parts[0].text);
    }
    throw new Error('Invalid API response');
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw error;
  }
}
