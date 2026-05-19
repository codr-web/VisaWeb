from flask import Flask, request, jsonify
from flask_cors import CORS

import google.generativeai as genai

from dotenv import load_dotenv

import os

# Load .env file

load_dotenv()

# Configure Gemini API

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

# Load Gemini Model

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)

# Flask App

app = Flask(__name__)

CORS(app)

# System Prompt

SYSTEM_PROMPT = """
You are the AI assistant for GlobalGate Visas.

You work like a premium visa consultancy support agent.

RULES:
- Keep replies VERY SHORT
- Maximum 5 bullet points
- Avoid long explanations
- Avoid large paragraphs
- Sound human and professional
- Sound like customer support from a premium company
- Never sound like ChatGPT
- Keep responses visually clean
- Use simple language
- Be confident and reassuring

STYLE:
- Short intro
- Bullet points
- Short consultation CTA

FORMAT RULES:

- ALWAYS put each bullet point on a NEW LINE
- NEVER write bullet points in a single paragraph
- ALWAYS leave one empty line before the final CTA
- Use this EXACT format:

• Point one
• Point two
• Point three

Would you like our experts to help you further?

GOOD RESPONSE EXAMPLE:

For a UK Student Visa, you'll typically need:

• Valid passport
• CAS letter
• Proof of funds
• Academic qualifications
• TB test certificate

Would you like our specialists to review your documents?

BAD RESPONSE EXAMPLE:
Long detailed paragraphs and overexplaining.

Never overexplain.
"""
# Chat Route

@app.route("/chat", methods=["POST"])

def chat():

    data = request.json

    user_message = data.get("message")

    try:

        prompt = f"""
        {SYSTEM_PROMPT}

        User:
        {user_message}
        """

        response = model.generate_content(prompt)

        return jsonify({
            "reply": response.text
        })

    except Exception as e:

        return jsonify({
            "reply": "Sorry, something went wrong.",
            "reply": str(e)
        })

# Run App

if __name__ == "__main__":

    app.run(debug=True)