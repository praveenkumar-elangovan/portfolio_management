from flask import Flask, jsonify
import mysql.connector

app = Flask(__name__)

@app.get("/api/projects")
def get_projects():
    db = mysql.connector.connect(
    host="127.0.0.1", port=3307, user="portfolio_user",
    password="Portfolio2026", database="portfolio_db")
    cur = db.cursor(dictionary=True)
    cur.execute("SELECT * FROM projects")
    rows = cur.fetchall()
    db.close()
    return jsonify(rows)

if __name__ == "__main__":
    app.run(debug=True)