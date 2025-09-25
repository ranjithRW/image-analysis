const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

if (!OPENAI_API_KEY) {
  console.error('OpenAI API key not found. Please add VITE_OPENAI_API_KEY to your .env file');
}

export interface ImageAnalysisResult {
  description: string;
  roast: string;
}

export async function analyzeImageForRoast(imageBase64: string): Promise<ImageAnalysisResult> {
  if (!OPENAI_API_KEY) {
    throw new Error('OpenAI API key not configured. Please add your API key to the .env file.');
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: `You are a witty but safe comedian bot called "Roast Me". Analyze this photo and provide:

1. DESCRIPTION: Describe the image objectively without guessing race, gender, age, or other sensitive traits. Focus only on visible details like clothing, accessories, posture, expressions, background, objects, etc.

2. ROAST: Generate one short, playful roast (1-2 sentences, under 30 words) that is lighthearted, meme-style, and safe for all audiences. Avoid offensive, sexual, threatening, or discriminatory content. Never reference race, religion, gender, or disability.

Format your response as JSON:
{
  "description": "objective description here",
  "roast": "witty roast here"
}`
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/jpeg;base64,${imageBase64}`,
                  detail: 'low'
                }
              }
            ]
          }
        ],
        max_tokens: 200,
        temperature: 0.8
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.error?.message || `API request failed: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      throw new Error('No response content received from API');
    }

    try {
      return JSON.parse(content);
    } catch {
      // If JSON parsing fails, try to extract roast from plain text
      const lines = content.split('\n').filter(line => line.trim());
      const roastLine = lines.find(line => 
        line.toLowerCase().includes('roast') || 
        line.includes('😅') || 
        line.includes('🔥') ||
        line.length > 20
      );
      
      return {
        description: "Photo analysis completed",
        roast: roastLine || "This photo is so unique, even AI needs a coffee break to process it! ☕"
      };
    }
  } catch (error) {
    console.error('Error analyzing image:', error);
    throw error instanceof Error ? error : new Error('Failed to analyze image');
  }
}