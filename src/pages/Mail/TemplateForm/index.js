import React, { useState, useEffect } from "react";

function TemplateForm({ templateTitle, templateContent, onValuesChange }) {
  // Regex tìm tất cả ${...}
  const regex = /\$\{(.*?)\}/g;

  // Tìm biến trong cả title và content, sau đó kết hợp, loại bỏ trùng lặp
  const titleMatches = [...(templateTitle || "").matchAll(regex)].map(
    (m) => m[1]
  );
  const contentMatches = [...(templateContent || "").matchAll(regex)].map(
    (m) => m[1]
  );

  const uniqueMatches = [...new Set([...titleMatches, ...contentMatches])];

  const [values, setValues] = useState({});

  const handleChange = (key, newValue) => {
    const updated = { ...values, [key]: newValue };
    setValues(updated);
    onValuesChange(updated); // gửi ngược lại Mail
  };

  // Reset form khi template thay đổi
  useEffect(() => {
    setValues({});
  }, [templateTitle, templateContent]);

  return (
    <div className="form-group">
      <label>
        <h2>Các tham số</h2>
      </label>
      {uniqueMatches.map((param) => (
        <div key={param}>
          <label>{param}: </label>
          <input
            value={values[param] || ""}
            onChange={(e) => handleChange(param, e.target.value)}
            placeholder={`Nhập giá trị cho ${param}`}
          />
        </div>
      ))}
    </div>
  );
}

// Demo
export default TemplateForm;
