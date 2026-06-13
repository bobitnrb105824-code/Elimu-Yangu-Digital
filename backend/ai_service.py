# ai_service.py (The OIAI Logic)

from langchain import HumanMessage, ChatOpenAI
from dotenv import load_dotenv

# This runs on the local server/edge device
def get_ai_response(student_query, student_history):
    # Initialize the AI (Use a small model for speed)
    chat = ChatOpenAI(model="gpt-3.5-turbo", temperature=0.7)
    
    # Context: "You are OIAI, a helpful teacher for Kenyan students."
    context = "You are OIAI, a friendly and encouraging teacher for Kenyan students. Always encourage the student to stay in school."
    
    # Append history so the AI remembers previous chats
    messages = [context] + student_history + [student_query]
    
    response = chat(messages)
    return response.content