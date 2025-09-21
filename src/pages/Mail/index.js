import { useState } from "react";
import "./Mail.css";
import { useNavigate } from "react-router-dom";
import TemplateForm from "./TemplateForm";

function Mail() {
  const navigate = useNavigate();

  const [id, setId] = useState("");
  const [to, setTo] = useState("");
  const [templateContent, setTemplateContent] = useState("");
  const [variables, setVariables] = useState({});
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(false);

  // Lấy danh sách templates từ BE khi load trang
  

  // Khi chọn id -> gọi BE lấy content
  const handleChangeId = () => {};

  const handleVariablesChange = (newValues) => {
    setVariables(newValues);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      id,
      to,
      variables,
    };

    console.log("Payload gửi BE:", payload);
    // fetch("/api/send", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(payload),
    // });
  };

  return (
    <div className="email-container">
      <form className="email-sender-form">
        <h2>Gửi email template</h2>
        <div className="email-template-info">
          <label htmlFor="id">Chọn ID template</label>
          <select
            id="id"
            value={id}
            onChange={(e) => handleChangeId(e.target.value)}
            required
          >
            <option value="">-- Chọn template --</option>
            {templates.map((t) => {
              <option key={t.id} value={t.id}>
                {t.id} - {t.name}
              </option>;
            })}
          </select>
        </div>

        <div className="email-template-info">
          <label htmlFor="to">To</label>
          <input
            id="to"
            type="email"
            placeholder="Nhập email bạn muốn gửi đến"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            required
          />
        </div>

        {loading && <p>Đang tải template ...</p>}

        {templateContent && !loading && (
          <>
            <div className="email-template-info">
              <label htmlFor="templateContent">Nội dung template</label>
              <input
                id="templateContent"
                placeholder="Nội dung Template"
                value={templateContent}
                onChange={(e) => setTemplateContent(e.target.value)}
                row={3}
              />
            </div>

            {/* Khi có templateContent thì render TemplateForm */}
            {templateContent && (
              <TemplateForm
                template={templateContent}
                onValuesChange={handleVariablesChange}
              />
            )}
          </>
        )}

        <div className="submit-btn">
          <button type="submit" className="send-email-button">
            Gửi Mail
          </button>
          <button
            type="submit"
            className="go-back-button"
            onClick={() => navigate("/home")}
          >
            Quay lại
          </button>
        </div>
      </form>
    </div>
  );
}

export default Mail;
