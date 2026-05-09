from flask import Blueprint, jsonify
from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv()

client = MongoClient(os.getenv("MONGO_URI"))
db = client[os.getenv("DB_NAME")]

leaderboard_routes = Blueprint("leaderboard_routes", __name__)

@leaderboard_routes.route("/leaderboard", methods=["GET"])
def leaderboard():

    participants = list(
        db.participants.find({}, {"_id": 0}).sort("score", -1)
    )

    return jsonify(participants)