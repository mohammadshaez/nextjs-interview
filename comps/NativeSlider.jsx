import React, { useState } from "react";

export default function NativeSlider({ value, setValue, min, max }) {
  //   const [value, setValue] = useState(50); // Initial slider value

  const handleChange = (event) => {
    setValue(event.target.value); // Update state on slide
  };

  return (
    <div style={{ padding: "20px", maxWidth: "300px" }}>
      <label
        htmlFor="custom-slider"
        style={{ display: "block", marginBottom: "8px" }}
      >
        <strong>{value}</strong>
      </label>
      <input
        id="custom-slider"
        type="range"
        min={min}
        max={max}
        step="1"
        value={value}
        onChange={handleChange}
        style={{ width: "100%" }}
      />
    </div>
  );
}
