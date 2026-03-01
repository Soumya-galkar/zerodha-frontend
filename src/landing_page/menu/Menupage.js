import React, { useState } from "react";
import Navbar from "../../Navbar";
function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <button onClick={() => setShowModal(true)}>Open Menu</button>

      {showModal && (
        <div className="modalOverlay">
          <div className="modalBox">
            <h2>Write Something</h2>
            <textarea placeholder="Type here..." />
            <br />
            <button onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;