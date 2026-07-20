import sqlite3

DATABASE = "topics.db"

def initialize_database():
    connection = sqlite3.connect(DATABASE)

    connection.execute(
        """
        CREATE TABLE IF NOT EXISTS topics (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL
        )
        """
    )
    connection.commit()
    connection.close()

    print("Database initialized successfully.")

if __name__ == "__main__":
    initialize_database()