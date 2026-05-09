import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import API from "../services/api";

function Dashboard() {
  const [analytics, setAnalytics] = useState({
    total_users: 0,
    total_participants: 0,
    top_score: 0,
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await API.get("/analytics");

      setAnalytics(response.data);
    } catch (error) {
      console.log("Analytics Error:", error);
    }
  };

  const cardStyle = {
    backgroundColor: "#111827",
    padding: "24px",
    borderRadius: "16px",
    width: "250px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  };

  return (
    <div
      style={{
        display: "flex",
        backgroundColor: "#0F172A",
        minHeight: "100vh",
        color: "#F8FAFC",
      }}
    >
      <Sidebar />

      <div
        style={{
          marginLeft: "240px",
          padding: "30px",
          width: "100%",
        }}
      >
        <h1
          style={{
            fontSize: "32px",
            marginBottom: "10px",
          }}
        >
          Dashboard
        </h1>

        <p
          style={{
            color: "#94A3B8",
            marginBottom: "30px",
          }}
        >
          Workshop analytics overview
        </p>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div style={cardStyle}>
            <h3
              style={{
                color: "#38BDF8",
                marginBottom: "10px",
              }}
            >
              Total Users
            </h3>

            <h1>{analytics.total_users}</h1>
          </div>

          <div style={cardStyle}>
            <h3
              style={{
                color: "#34D399",
                marginBottom: "10px",
              }}
            >
              Total Participants
            </h3>

            <h1>
              {analytics.total_participants}
            </h1>
          </div>

          <div style={cardStyle}>
            <h3
              style={{
                color: "#FBBF24",
                marginBottom: "10px",
              }}
            >
              Top Score
            </h3>

            <h1>{analytics.top_score}</h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;