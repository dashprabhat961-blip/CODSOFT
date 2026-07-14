from flask import Flask, render_template, request, jsonify
from datetime import datetime

app = Flask(__name__)


# Function to generate chatbot responses
def chatbot_response(user_message):
    message = user_message.lower()

    if "hello" in message or "hi" in message:
        return "Hello! 👋 How can I help you today?"

    elif "how are you" in message:
        return "I'm doing great! Thanks for asking. 😊"

    elif "your name" in message:
        return "I'm a Rule-Based Chatbot built using Flask."

    elif "python" in message:
        return "Python is a popular programming language used in AI, Web Development, and Data Science."

    elif "time" in message:
        current_time = datetime.now().strftime("%I:%M %p")
        return f"The current time is {current_time}."

    elif "date" in message:
        current_date = datetime.now().strftime("%d-%m-%Y")
        return f"Today's date is {current_date}."

    elif "bye" in message:
        return "Goodbye! Have a wonderful day. 👋"

    elif "thank" in message:
        return "You're welcome! 😊"

    else:
        return "Sorry, I didn't understand that. Please try asking something else."


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/get_response", methods=["POST"])
def get_response():
    user_message = request.json.get("message")
    bot_reply = chatbot_response(user_message)
    return jsonify({"response": bot_reply})


if __name__ == "__main__":
    app.run(debug=True)