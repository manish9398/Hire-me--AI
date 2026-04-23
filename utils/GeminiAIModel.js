export const chatSession = {
  sendMessage: async (prompt) => {
    try {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "meta-llama/llama-3-8b-instruct", // ✅ ONLY THIS MODEL
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
        }),
      });

      const data = await res.json();
      console.log("FULL RESPONSE:", data);

      if (!res.ok) {
        throw new Error(data.error?.message || "API error");
      }

      return {
        response: {
          text: () => data.choices[0].message.content,
        },
      };
    } catch (error) {
      console.error("OpenRouter Error:", error);
      throw error;
    }
  },
};
