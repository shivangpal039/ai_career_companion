import os
import json

from dotenv import load_dotenv
from groq import Groq


load_dotenv()


GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GROQ_MODEL = os.getenv(
    "GROQ_MODEL",
    "llama-3.3-70b-versatile"
)


if not GROQ_API_KEY:
    raise ValueError(
        "GROQ_API_KEY is missing from .env"
    )


client = Groq(
    api_key=GROQ_API_KEY
)


def generate_career_analysis(prompt):

    response = client.chat.completions.create(

        model=GROQ_MODEL,

        messages=[
            {
                "role": "system",
                "content": """
You are an AI Career Companion.

You analyze student resumes, ATS results,
job descriptions and career goals.

Your recommendations must be:
- practical
- role-specific
- evidence-based
- concise
- honest

Never invent skills, projects,
experience or achievements.
"""
            },

            {
                "role": "user",
                "content": prompt
            }
        ],

        temperature=0.3,

        max_completion_tokens=3000,

        response_format={
            "type": "json_object"
        }
    )

    content = response.choices[0].message.content

    try:

        return json.loads(content)

    except json.JSONDecodeError:

        return {
            "error": "Invalid JSON returned by Llama",
            "raw_response": content
        }