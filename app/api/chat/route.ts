import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { personas } from "@/app/lib/personas";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key is not configured built in environment variables." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { messages, personaId } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Messages array is required." },
        { status: 400 }
      );
    }

    const persona = personas[personaId];
    if (!persona) {
      return NextResponse.json(
        { error: "Invalid persona ID." },
        { status: 400 }
      );
    }

    // We will use a Gemini model available in the environment.
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: persona.systemPrompt,
      generationConfig: {
        temperature: 0.7,
      }
    });

    // Format the messages for Gemini
    // Gemini requires the history to start with a user message.
    // If our history starts with an assistant greeting, we drop it.
    let slicedMessages = messages.slice(0, -1);
    if (slicedMessages.length > 0 && slicedMessages[0].role !== "user") {
      slicedMessages = slicedMessages.slice(1);
    }

    const formattedHistory = slicedMessages.map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    const lastMessage = messages[messages.length - 1].content;

    const chat = model.startChat({
      history: formattedHistory,
    });

    const result = await chat.sendMessage(lastMessage);
    const responseText = result.response.text();

    return NextResponse.json({ response: responseText });
  } catch (error: any) {
    console.error("Error in chat API:", error);
    return NextResponse.json(
      { error: "Failed to fetch response from Gemini API.", details: error.message },
      { status: 500 }
    );
  }
}
