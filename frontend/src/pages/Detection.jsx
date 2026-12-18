import React, { useState } from 'react';

export default function Detection() {
  const [file, setFile] = useState(null);

  return (
    <div className="page detection-page">
      <h2>Plant Disease Detection</h2>
      <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
      <button disabled={!file}>Analyze Leaf</button>
    </div>
  );
}
