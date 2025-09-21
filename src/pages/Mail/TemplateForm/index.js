import React, { useState, useEffect } from "react";

function TemplateForm({ template, onValuesChange }) {
  // Regex tìm tất cả ${...}
  const regex = /\$\{(.*?)\}/g;
  const matches = [...template.matchAll(regex)].map((m) => m[1]); // ["username", "plan"]

  const [values, setValues] = useState({});

  const handleChange = (key, newValue) => {
    const updated = { ...values, [key]: newValue };
    setValues(updated);
    onValuesChange(updated); // gửi ngược lại Mail
  };

  useEffect(() => {
    setValues({});
  }, [template]);

  const handleSubmit = () => {
    console.log(values);
    // Gửi fetch POST tới BE
    // fetch("/api/send", { method: "POST", body: JSON.stringify(values) })
  };

  return (
    <div>
      <p>
        <b>Template gốc:</b> {template}
      </p>
      {matches.map((param) => (
        <div key={param}>
          <label>{param}: </label>
          <input
            value={values[param] || ""}
            onChange={(e) => handleChange(param, e.target.value)}
          />
        </div>
      ))}
      <button onClick={handleSubmit}>Gửi Email</button>
    </div>
  );
}

// Demo
export default TemplateForm;