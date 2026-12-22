import os
from dotenv import load_dotenv
from flask import Flask, jsonify
import mysql.connector

load_dotenv()
app = Flask(__name__)

@app.get("/api/projects")
def get_projects():
    db = mysql.connector.connect(
        host=os.getenv("DB_HOST"),
        port=int(os.getenv("DB_PORT", "3306")),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME"),
    )
    cur = db.cursor(dictionary=True)
    cur.execute("SELECT * FROM projects")
    rows = cur.fetchall()
    db.close()
    return jsonify(rows)

if __name__ == "__main__":
    app.run()