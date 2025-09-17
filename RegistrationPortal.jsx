import { useState, useEffect } from "react";
import styled from "styled-components";

// Heading (full width)
const Heading = styled.div`
  color: whitesmoke;
  background-color: black;
  text-align: center;
  padding: 20px;
  width: 100%;

  h1 {
    margin: 0;
    font-size: 2.2rem;
  }
`;

// Title Row (Title + Ends in)
const TitleRow = styled.div`
  display: flex;
  justify-content: space-between; /* Title left, Ends in right */
  align-items: center;
  width: 100%;
  margin-bottom: 10px;
`;

// Title (left aligned)
const Title = styled.div`
  font-size: 25px;
  font-weight: bold;
  text-align: center;
`;

// Ends in (right side text)
const EndsIn = styled.div`
  font-size: 14px;
  color: red;
  font-weight: bold;
`;

// Small gap inside description
const Gap = styled.div`
  margin-left: 10px;
`;

// Event Card
const Card = styled.div`
  margin: 20px 0;
  padding: 15px;
  background: white;
  color: black;
  border-radius: 10px;
  width: 100%;
  max-width: 800px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
  display: flex;
  gap: 20px;

  img {
    width: 220px;
    height: auto;
    border-radius: 8px;
    object-fit: cover;
  }

  .details {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .info {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    p {
      margin: 0;
      font-size: 15px;
      line-height: 1.4;
    }

    .actions {
      margin-top: 20px;
      display: flex;
      justify-content: flex-start;

      .register-btn {
        background: #007bff;
        color: white;
        border: none;
        padding: 10px 16px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 15px;
        transition: background 0.3s ease;
        text-decoration: none;
      }

      .register-btn:hover {
        background: #0056b3;
      }
    }
  }
`;

export default function RegistrationPortal() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("events");
    if (saved) {
      setEvents(JSON.parse(saved));
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem("events");
      setEvents(updated ? JSON.parse(updated) : []);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Function to calculate "Ends in"
  const getDaysLeft = (dateString) => {
    if (!dateString) return "No end date";

    const today = new Date();
    const eventDate = new Date(dateString);

    const diffTime = eventDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Format the actual date nicely (e.g., Fri, Sep 5, 2025)
    const formattedDate = eventDate.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    return diffDays > 0
      ? `${diffDays} days (${formattedDate})`
      : `Ended (${formattedDate})`;
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Full Width Heading */}
      <Heading>
        <h1>2025 Event</h1>
      </Heading>

      {/* Content Row: Sidebar + Divider + Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "row" }}>
        {/* Sidebar */}
        <div
          style={{
            flex: "0 0 15%",
            backgroundColor: "#222",
            color: "white",
            padding: "20px",
          }}
        >
          <h2>Sidebar</h2>
          <p>Navigation / Menu</p>
        </div>

        {/* Divider */}
        <div style={{ flex: "0 0 0.2%", backgroundColor: "white" }} />

        {/* Main */}
        <div
          style={{
            flex: "0 0 84.8%",
            padding: "20px",
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {events.length === 0 ? (
            <p>No events available yet.</p>
          ) : (
            events.map((ev) => (
              <Card key={ev.id}>
                <img src={ev.image} alt="Uploaded" />
                <div className="details">
                  <div className="info">
                    {/* Title + Ends in Row */}
                    <TitleRow>
                      <Title>{ev.title}</Title>
                      <EndsIn>Ends In: {getDaysLeft(ev.lastDate)}</EndsIn>
                    </TitleRow>

                    <p>
                      <strong>Description:</strong>
                    </p>
                    <Gap>
                      <p>{ev.description}</p>
                    </Gap>
                    <p>
                      <strong>Date:</strong> {ev.date}
                    </p>
                    <p>
                      <strong>Time:</strong> {ev.time}
                    </p>
                    {/* Removed Last Date field */}
                  </div>
                  

                  <div className="actions">
                    <a
                      href={ev.link}
                      className="register-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                      >
                      Register
                    </a>
                  </div>
                 
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
