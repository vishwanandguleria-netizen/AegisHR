from app.gemini_service import ask_gemini

response = ask_gemini(
    "Say hello"
)

print(response)