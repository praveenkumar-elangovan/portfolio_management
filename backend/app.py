import os
import certifi
import mysql.connector
from dotenv import load_dotenv
from flask import Flask, jsonify
from flask_cors import CORS

load_dotenv()
app = Flask(__name__)
CORS(app, origins=[os.getenv("FRONTEND_URL", "http://localhost:3000")])

@app.get("/")
def home():
    return jsonify(message="API is running")

@app.get("/api/projects")
def get_projects():
    db = mysql.connector.connect(
        host=os.getenv("DB_HOST"),
        port=int(os.getenv("DB_PORT", "4000")),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME"),
        ssl_ca=certifi.where(),
        ssl_verify_cert=True,
        ssl_verify_identity=True,
    )
    try:
        cur = db.cursor(dictionary=True)
        cur.execute("SELECT * FROM projects")
        return jsonify(cur.fetchall())
    finally:
        db.close()

if __name__ == "__main__":
    app.run()