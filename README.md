# Scaler Persona Chatbot

A Next.js full-stack application featuring three distinct AI personas: Anshuman Singh, Abhimanyu Saxena, and Kshitij Mishra. Powered by the Gemini API.

## Features
- 🎭 **Three distinct Personas**: Switch between Anshuman (DSA), Abhimanyu (System Design), and Kshitij (LLD/OOP).
- 🧠 **Advanced Prompt Engineering**: Utilizes Chain-of-Thought, Few-Shot examples, and negative constraints to ensure high-quality behaviors.
- ⚡ **Next.js API Routes**: Secure backend calling to Google's Gemini SDK to obscure API keys.
- 📱 **Responsive UI**: Clean UI built with Tailwind CSS, supporting mobile and desktop, including suggestion chips and typing indicators.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file based on the provided `.env.example`:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000 to view it in the browser.

## Deployment
This app is deployed and live on Vercel:
**[Live Project URL](https://persona-based-chatbot-gen-ai-1-fbfd.vercel.app/)**

(If deploying yourself, ensure `GEMINI_API_KEY` is added to your project's Environment Variables in Vercel settings.)

## Documentation
- Read `prompts.md` to understand the prompt engineering breakdown.
- Read `reflection.md` to view lessons learned.
