from flask import Blueprint, request, jsonify
from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv()

client = MongoClient(os.getenv("MONGO_URI"))
db = client[os.getenv("DB_NAME")]

participant_routes = Blueprint("participant_routes", __name__)

@participant_routes.route("/participants", methods=["POST"])
def add_participant():

    data = request.json

    participant = {
        "name": data.get("name"),
        "score": data.get("score"),
        "workshop": data.get("workshop")
    }

    db.participants.insert_one(participant)

    return jsonify({
        "message": "Participant added successfully"
    }), 201


@participant_routes.route("/participants", methods=["GET"])
def get_participants():

    participants = list(db.participants.find({}, {"_id": 0}))

    return jsonify(participants)