from flask import Flask
from flask_cors import CORS
from routes.analytics_routes import analytics_routes
from routes.user_routes import user_routes
from routes.participant_routes import participant_routes
from routes.leaderboard_routes import leaderboard_routes

app = Flask(__name__)
CORS(app)

app.register_blueprint(user_routes)
app.register_blueprint(participant_routes)
app.register_blueprint(leaderboard_routes)
app.register_blueprint(analytics_routes)
@app.route("/")
def home():
    return {
        "message": "Coding Workshop Backend Running"
    }

if __name__ == "__main__":
    app.run(debug=True)