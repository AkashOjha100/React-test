import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // stop page refresh

    // simple validation
    if (!name || !email) {
      alert("Please fill all fields ❌");
      return;
    }

    // success popup
    alert("Form submitted successfully ✅");

    // clear form
    setName("");
    setEmail("");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Simple React Form</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <br />

        <div>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
