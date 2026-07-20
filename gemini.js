const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY";

async function askGemini(prompt) {
    const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=" + GEMINI_API_KEY,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            {
                                text: prompt
                            }
                        ]
                    }
                ]
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        console.log("Status:", response.status);
        console.log("Response:", data);
        throw new Error(JSON.stringify(data));
    }

    return data.candidates[0].content.parts[0].text;
}