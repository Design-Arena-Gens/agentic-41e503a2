import { NextRequest, NextResponse } from "next/server";

const OPENAI_ENDPOINT = "https://api.openai.com/v1/chat/completions";
const DEFAULT_REPLY =
  "सध्या थेट AI सेवा उपलब्ध नाही. तरीही आपण अभ्यास, सवयी आणि झोपेवर लक्ष केंद्रित करा. सेटिंग्जमध्ये लक्ष्ये अद्यतनित करायला विसरू नका!";

type ChatPayload = {
  messages: { role: "user" | "assistant"; content: string }[];
};

export async function POST(request: NextRequest) {
  const body = (await request.json()) as ChatPayload;
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ reply: DEFAULT_REPLY });
  }

  try {
    const response = await fetch(OPENAI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        temperature: 0.7,
        messages: [
          {
            role: "system",
            content:
              "You are Learnnova, an encouraging study assistant speaking primarily in Marathi with sprinkle of helpful English terms when needed.",
          },
          ...(body.messages ?? []),
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const message =
        data?.error?.message ?? "AI सेवेमध्ये समस्या आली आहे. कृपया नंतर प्रयत्न करा.";
      return NextResponse.json({ reply: message }, { status: 200 });
    }

    const answer =
      data?.choices?.[0]?.message?.content ??
      "तुमच्या प्रश्नावर विचार करताना काही अडचण आली. पुन्हा एकदा विचारू शकता.";

    return NextResponse.json({ reply: answer });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "नेटवर्क समस्येमुळे प्रतिसाद मिळाला नाही.";
    return NextResponse.json({ reply: `${DEFAULT_REPLY}\n\n(त्रुटी: ${message})` }, { status: 200 });
  }
}

