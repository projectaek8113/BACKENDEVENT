import { useState, useEffect } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";  // ✅ import navigate hook

const Heading = styled.div`
  color: whitesmoke;
  background-color: black;
  text-align: center;
  padding: 30px 20px;
  width: 100%;
  margin: 0;

  h1 { margin:0; font-size:2.5rem; }
`;

const Signup = styled.button`
  align-self: flex-start;
  margin-left: auto;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  padding: 10px 16px;
  font-size: 15px;
  transition: background 0.3s ease;

  &:hover {
    background: #0056b3;
  }
`;

const Title = styled.div`
  font-size: 28px;
  font-weight: bold;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 12px; /* gap between title and EndsIn */
`;

const Gap = styled.div`
  margin-left:20px;
  font-size: 16px;
`;

const Plus = styled.button`
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: #000;
  color: #fff;
  font-size: 32px;
  border: none;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  cursor: pointer;
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
  &:hover { background: #333; }
`;

const Overlay = styled.div`
  position: fixed;
  top:0; left:0; width:100%; height:100%;
  background: rgba(0,0,0,0.6);
  display:flex; align-items:center; justify-content:center;
  z-index:50;
`;

const FormContainer = styled.div`
  background:white; color:black; border-radius:10px;
  width:90%; max-width:500px; padding:20px;
  box-shadow:0 4px 10px rgba(0,0,0,0.3);

  form { display:flex; flex-direction:column; gap:15px; }
  input, textarea { width:100%; padding:8px; border:1px solid #ccc; border-radius:6px; }
`;

const Card = styled.div`
  margin-top: 20px;
  padding: 15px;
  background: white;
  color: black;
  border-radius: 10px;
  width: 100%;
  max-width: 600px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.3);
  display: flex; gap: 20px;

  img { flex:1; width:100%; max-width:250px; max-height:300px; object-fit:contain; border-radius:8px; }

  .details {
    flex:2; display:flex; flex-direction:column; justify-content:space-between;

    .info { display:flex; flex-direction:column; gap:20px; }
    p { margin:0; font-size:16px; }

    .actions {
      margin-top:20px;
      display:flex; justify-content:flex-end; gap:10px; align-items:center;
    }

    .register-btn {
      background: #007bff; color:white; border:none;
      padding:10px 16px; border-radius:6px; cursor:pointer;
      font-size:15px; transition:background 0.3s ease;
    }
    .register-btn:hover { background:#0056b3; }

    .delete-btn {
      background: #dc3545; color:white; border:none;
      padding:10px 16px; border-radius:6px; cursor:pointer;
      font-size:15px; transition:background 0.3s ease;
    }
    .delete-btn:hover { background:#a71d2a; }
  }
`;

export default function Admin() {
  const [showForm, setShowForm] = useState(false);
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("events");
    if (saved) setEvents(JSON.parse(saved));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const file = form.image.files[0];
    if (!file) return;

    const toBase64 = file =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = err => reject(err);
      });

    const base64Image = await toBase64(file);

    const newEvent = {
      id: Date.now() + Math.random(),
      title: form.title.value,
      image: base64Image,
      description: form.description.value,
      date: form.date.value,
      time: form.time.value,
      lastDate: form.lastDate.value,   // ✅ Save LastDate
      link: form.link.value
    };

    const updatedEvents = [...events, newEvent];
    setEvents(updatedEvents);
    localStorage.setItem("events", JSON.stringify(updatedEvents));

    form.reset();
    setShowForm(false);
  };

  const handleDelete = (id) => {
    const updatedEvents = events.filter(ev => ev.id !== id);
    setEvents(updatedEvents);
    localStorage.setItem("events", JSON.stringify(updatedEvents));
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-6" style={{ backgroundColor: "white", color: "black" }}>
      <Heading><h1>2025 Event Admin</h1></Heading>
      <br />

      <div style={{ display: "flex", justifyContent: "flex-start", width: "100%" }}>
        <Signup onClick={() => navigate("/signup")}>Signup</Signup>
      </div>

      {showForm && (
        <Overlay>
          <FormContainer>
            <form onSubmit={handleSubmit}>
              <div>
                <label>Title</label>
                <input type="text" name="title" required/>
              </div>
              <div>
                <label>Image:</label>
                <input type="file" name="image" accept="image/*" required />
              </div>
              <div>
                <label>Description:</label>
                <textarea name="description" rows="3" required />
              </div>
              <div>
                <label>Date:</label>
                <input type="date" name="date" required />
              </div>
              <div>
                <label>Time:</label>
                <input type="time" name="time" required />
              </div>
              {/* ✅ New LastDate field */}
              <div>
                <label>Last Date:</label>
                <input type="date" name="lastDate" required />
              </div>
              <div>
                <label>Registration Link:</label>
                <input type="text" name="link" placeholder="https://example.com/register" required />
              </div>
              <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                <button type="submit" className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">Save</button>
                <button type="button" onClick={() => setShowForm(false)} className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded">Cancel</button>
              </div>
            </form>
          </FormContainer>
        </Overlay>
      )}

      <Plus onClick={() => setShowForm(true)}>+</Plus>
      <center>
        <div style={{ width: "100%", maxWidth: "800px", marginTop: "20px" }}>
          {events.map(ev => (
            <Card key={ev.id}>
              <img src={ev.image} alt="Event" />
              <div className="details">
                <div className="info">
                  {/* ✅ Title with EndsIn */}
                  <Title>
                    <p><strong>{ev.title}</strong></p>
                    {ev.lastDate && (
                      <p style={{ fontSize: "16px", color: "red" }}>
                        (Ends In: {ev.lastDate})
                      </p>
                    )}
                  </Title>

                  <table>
                    <tbody>
                      <tr>
                        <td>
                          <p><strong>Description:</strong></p>
                          <Gap>
                            <p>{ev.description}</p>
                          </Gap>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <p><strong>Date:</strong> {ev.date}</p>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <p><strong>Time:</strong> {ev.time}</p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="actions">
                  <a href={ev.link} target="_blank" rel="noopener noreferrer" className="register-btn">Register</a>
                  <button className="delete-btn" onClick={() => handleDelete(ev.id)}>Delete</button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </center>
    </div>
  );
}
