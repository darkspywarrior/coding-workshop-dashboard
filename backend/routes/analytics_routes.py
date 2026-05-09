from flask import Blueprint, jsonify
from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv()

client = MongoClient(os.getenv("MONGO_URI"))
db = client[os.getenv("DB_NAME")]

analytics_routes = Blueprint(
    "analytics_routes",
    __name__
)

@analytics_routes.route("/analytics")
def analytics():

    total_users = db.users.count_documents({})
    total_participants = db.participants.count_documents({})

    top_participant = db.participants.find_one(
        sort=[("score", -1)]
    )

    return jsonify({
        "total_users": total_users,
        "total_participants": total_participants,
        "top_score":
        top_participant["score"]
        if top_participant else 0
    })