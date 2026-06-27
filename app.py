from flask import Flask, render_template, request, jsonify
from difflib import SequenceMatcher
from dotenv import load_dotenv
from google import genai
import json
import os

# Load environment variables
load_dotenv()

# Gemini API
gemini_api_key = os.getenv("GEMINI_API_KEY")
client = genai.Client(api_key=gemini_api_key) if gemini_api_key else None

app = Flask(__name__)

# Load FAQ data
with open("data/Faq.json", "r", encoding="utf-8") as file:
    faq_data = json.load(file)


def similarity(a, b):
    return SequenceMatcher(None, a.lower(), b.lower()).ratio()


def ask_gemini(question):
    if client is None:
        return "I can answer internship FAQs right now, but the AI service is not configured yet."

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=f"""
You are GenZenix Agent Bot.

You are a helpful, professional AI assistant.

If the user asks about internships, answer professionally.

If they ask general questions, answer naturally.

Keep answers concise and easy to understand.

Question:
{question}
"""
        )

        return response.text

    except Exception:
        return "The AI service is busy right now. Please try again in a moment, or ask one of the internship FAQ questions."
    
def get_best_answer(user_question):

    best_score = 0
    best_answer = None

    for item in faq_data:

        score = similarity(user_question, item["question"])

        if score > best_score:
            best_score = score
            best_answer = item["answer"]

    # If FAQ found
    if best_score >= 0.50:
        return best_answer

    # Otherwise ask Gemini
    return ask_gemini(user_question)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():

    user_message = request.json.get("message", "")

    answer = get_best_answer(user_message)

    return jsonify({
        "reply": answer
    })


if __name__ == "__main__":
    app.run(debug=True)