from flask import Flask, render_template, request, jsonify
import pandas as pd

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)

books = pd.read_csv("dataset/books.csv")

vectorizer = TfidfVectorizer()

genre_vectors = vectorizer.fit_transform(books["Genre"])

similarity_matrix = cosine_similarity(genre_vectors)


def suggest_books(book_name):

    if book_name not in books["Book"].values:
        return []

    book_index = books[books["Book"] == book_name].index[0]

    scores = list(enumerate(similarity_matrix[book_index]))

    scores = sorted(scores, key=lambda x: x[1], reverse=True)

    recommended_books = []

    for item in scores[1:6]:

        recommended_books.append(
            books.iloc[item[0]]["Book"]
        )

    return recommended_books


@app.route("/")
def home():

    return render_template(
        "index.html",
        books=books["Book"].tolist()
    )


@app.route("/suggest", methods=["POST"])
def suggest():

    selected_book = request.json.get("book")

    result = suggest_books(selected_book)

    return jsonify({
        "books": result
    })


if __name__ == "__main__":
    app.run(debug=True)