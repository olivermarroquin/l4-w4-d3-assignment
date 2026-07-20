import sqlite3

from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

DATABASE = "topics.db"

@app.route("/api/topics", methods=["GET"])
def get_topics():
    connection = sqlite3.connect(DATABASE)
    
    cursor = connection.cursor()

    cursor.execute("SELECT id, name FROM topics")

    rows = cursor.fetchall()

    connection.close()

    topics = []

    for row in rows:
        topics.append({
            "id": row[0],
            "name": row[1]
        })

    return jsonify(topics)


@app.route("/api/topics", methods=["POST"])
def create_topic():
    data = request.get_json()

    connection = sqlite3.connect(DATABASE)
    cursor = connection.cursor()

    cursor.execute(
        "INSERT INTO topics (name) VALUES (?)",
        (data["name"],)
    )

    connection.commit()
    connection.close()

    return jsonify({"message": "Topic created"}), 201


if __name__ == "__main__":
    app.run(debug=True, port=5001)