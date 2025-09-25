import { useEffect, useState } from "react";
import "./Mail.css";
import { useNavigate } from "react-router-dom";
import TemplateForm from "./TemplateForm";
import { getAllEmailTemplates, sendEmailTemplate } from "../../service/api";

function Mail() {
  const navigate = useNavigate();

  const [id, setId] = useState("");
  const [to, setTo] = useState("");
  const [variables, setVariables] = useState({});

  const [templateContent, setTemplateContent] = useState("");
  const [templateTitle, setTemplateTitle] = useState("");
  const [templates, setTemplates] = useState([]);

  const [notification, setNotification] = useState("");

  // Lấy danh sách templates từ BE khi load trang
  const fetchTemplates = async () => {
    try {
      const response = await getAllEmailTemplates();
      if (response.data.result) setTemplates(response.data.result);
      else setTemplates([]);
    } catch (e) {
      console.error("Không load được danh sách do lỗi sau: " + e);
      setNotification("Lỗi: Không thể tải danh sách template.");
      setTemplates([]);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  // console.log(templates);

  // Khi chọn id -> gọi BE lấy content
  const handleSelectTemplate = (selectedId) => {
    setId(selectedId);

    if (!selectedId) {
      setTemplateContent("");
      return;
    }

    // Tìm template đầy đủ trong danh sách đã fetch về
    const selectedTemplate = templates.find(
      (t) => t.id.toString() === selectedId
    );

    if (selectedTemplate) {
      setTemplateContent(selectedTemplate.templateContent);
      setTemplateTitle(selectedTemplate.templateTitle);
    }
  };

  const handleVariablesChange = (newValues) => {
    setVariables(newValues);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNotification("");

    if (!id || !to) {
      setNotification("Vui lòng điền đầy đủ thông tin");
      return;
    }

    const payload = {
      id: parseInt(id),
      to,
      variables: variables,
    };

    try {
      await sendEmailTemplate(payload);
      setNotification("Gửi email thành công");

      setId("");
      setTo("");
      setTemplateContent("");
    } catch (e) {
      setNotification("Lỗi: Gửi email thất bại");
      console.error("Payload gửi đi: ", payload);
      console.error(e);
    }
  };

  return (
    <div className="email-container">
      <form className="email-sender-form" onSubmit={handleSubmit}>
        <h2>Gửi email template</h2>
        {notification && <p className="error-text">{notification}</p>}

        <div className="form-group">
          <label htmlFor="id">Chọn ID template</label>
          <select
            id="id"
            value={id}
            onChange={(e) => handleSelectTemplate(e.target.value)}
            required
          >
            <option value="">-- Chọn template --</option>
            {templates.map((t) => (
              <option key={t.id} value={t.id}>
                {t.id} - {t.templateTitle}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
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

        {templateContent && (
          <>
            <div className="email-template-info">
              <label htmlFor="templateContent">Nội dung template</label>
              <input
                id="templateContent"
                placeholder="Nội dung Template"
                value={templateContent}
                row={3}
              />
            </div>

            {/* Khi có templateContent thì render TemplateForm */}
            {templateContent && (
              <TemplateForm
                templateContent={templateContent}
                templateTitle={templateTitle}
                onValuesChange={handleVariablesChange}
              />
            )}
          </>
        )}

        <div className="submit-btn">
          <button
            type="submit"
            className="send-email-button"
            onClick={handleSubmit}
          >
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
