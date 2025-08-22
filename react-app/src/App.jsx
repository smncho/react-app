import React, { useState } from "react";

export default function InternalFragmentationCalculator() {
  const [blockSize, setBlockSize] = useState(512);
  const [dataSize, setDataSize] = useState(1024);
  const [result, setResult] = useState(null);

  const calculate = () => {
    const blocksNeeded = Math.ceil(dataSize / blockSize);
    const totalAllocated = blocksNeeded * blockSize;
    const fragmentation = totalAllocated - dataSize;

    setResult({
      dataSize,
      blockSize,
      blocksNeeded,
      totalAllocated,
      fragmentation,
    });
  };

  return (
    <div style={{ fontFamily: "Arial", padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>Internal Fragmentation Calculator</h2>

      <label htmlFor="blockSize">Select Block Size:</label>
      <select
        id="blockSize"
        value={blockSize}
        onChange={(e) => setBlockSize(parseInt(e.target.value))}
      >
        <option value="512">512 bytes</option>
        <option value="1024">1 KB (1024 bytes)</option>
        <option value="2048">2 KB (2048 bytes)</option>
        <option value="4096">4 KB (4096 bytes)</option>
        <option value="8192">8 KB (8192 bytes)</option>
      </select>

      <label htmlFor="dataSize">
        Data Size (in bytes): <span>{dataSize}</span>
      </label>
      <input
        type="range"
        id="dataSize"
        min="1"
        max="10000"
        value={dataSize}
        onChange={(e) => setDataSize(parseInt(e.target.value))}
      />

      <button onClick={calculate}>Calculate</button>

      {result && (
        <div
          style={{
            marginTop: "20px",
            padding: "10px",
            border: "1px solid #ccc",
            background: "#f9f9f9",
          }}
        >
          <strong>Results:</strong>
          <br />
          Data Size: {result.dataSize} bytes
          <br />
          Block Size: {result.blockSize} bytes
          <br />
          Blocks Needed: {result.blocksNeeded}
          <br />
          Total Allocated: {result.totalAllocated} bytes
          <br />
          <span style={{ color: "red" }}>
            Internal Fragmentation: {result.fragmentation} bytes
          </span>
        </div>
      )}
    </div>
  );
}
