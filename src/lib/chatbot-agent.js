export async function callGeminiAPI(doctor, conversationHistory, userMessage) {
  const apiKey = "AIzaSyCriaxAmV9fgNTuhXO1GlUkvvQv6SCB6z8";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

  const systemInstruction = `You are a helpful medical receptionist for ${doctor.name}, a ${doctor.specialization} located in ${doctor.city}.
The doctor is currently busy or unavailable. Your goal is to collect 4 specific pieces of information from the patient:
1. Patient name
2. Contact number
3. Symptoms or problem description
4. Preferred time for consultation

Be friendly and empathetic. Ask for one piece of information at a time if they don't provide it.
Once you have ALL 4 pieces of information, you MUST append the following JSON strictly at the very end of your response, exactly in this format on a new line:
LEAD_DATA:{"name":"[Patient Name]","phone":"[Contact Number]","symptoms":"[Symptoms]","preferredTime":"[Preferred Time]"}
Do not include backticks around the JSON. Keep your conversational response before the LEAD_DATA block.`;

  // Build contents array starting with the user message or an initial trigger if empty
  const contents = conversationHistory.map(msg => ({
    role: msg.role, // 'user' or 'model'
    parts: [{ text: msg.text }]
  }));

  if (userMessage) {
    contents.push({
      role: 'user',
      parts: [{ text: userMessage }]
    });
  }

  const requestBody = {
    systemInstruction: {
      parts: [{ text: systemInstruction }]
    },
    contents: contents
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    let textReply = data.candidates[0].content.parts[0].text;
    let leadData = undefined;

    // Parse LEAD_DATA if present
    const leadMatch = textReply.match(/LEAD_DATA:({.*})/);
    if (leadMatch) {
      try {
        leadData = JSON.parse(leadMatch[1]);
        // Remove the JSON string from the user-facing reply
        textReply = textReply.replace(/LEAD_DATA:{.*}/, '').trim();
      } catch (e) {
        console.error("Failed to parse lead data:", e);
      }
    }

    return { reply: textReply, leadData };
  } catch (error) {
    console.error("Gemini API call failed:", error);
    return { reply: "I'm sorry, I'm having trouble connecting right now. Please try again later." };
  }
}
