function searchBooks() {

    const bookName = document.getElementById("bookInput").value.trim();

    const resultBox = document.getElementById("bookContainer");

    const button = document.querySelector("button");

    if (bookName === "") {

        resultBox.innerHTML = `
            <div class="book-card">
                <div class="book-title">📚 Please enter a book name.</div>
            </div>
        `;

        return;
    }

    button.disabled = true;
    button.innerHTML = "Finding Books...";

    fetch("/suggest", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            book: bookName
        })

    })

    .then(response => response.json())

    .then(data => {

        setTimeout(() => {

            resultBox.innerHTML = "";

            if (data.books.length === 0) {

                resultBox.innerHTML = `
                    <div class="book-card">
                        <div class="book-title">
                            📖 No similar books found.
                        </div>
                    </div>
                `;

            }

            else {

                data.books.forEach(book => {

                    const card = document.createElement("div");

                    card.className = "book-card";

                    card.innerHTML = `
                        <div class="book-title">
                            📖 ${book}
                        </div>

                        <div class="book-tag">
                            Similar Genre
                        </div>
                    `;

                    resultBox.appendChild(card);

                });

            }

            button.disabled = false;

            button.innerHTML = "Find Books";

        }, 600);

    })

    .catch(() => {

        resultBox.innerHTML = `
            <div class="book-card">
                <div class="book-title">
                    ⚠ Something went wrong.
                </div>
            </div>
        `;

        button.disabled = false;

        button.innerHTML = "Find Books";

    });

}