import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { logout, updateEmailTemplate } from "../../service/api";

function Update() {
  const location = useLocation();
  const oldTemplate = location.state; // template được truyền từ Home
  const { id } = useParams();

  const navigate = useNavigate();

  const [templateTitle, setTemplateTitle] = useState(
    oldTemplate?.templateTitle || ""
  );
  const [templateContent, setTemplateContent] = useState(
    oldTemplate?.templateContent || ""
  );

  const [error, setError] = useState("");

  const handleUpdateTemplate = async () => {
    if (!templateTitle.trim() || !templateContent.trim()) {
      setError("Tên và nội dung template không được để trống.");
      return;
    }

    try {
      await updateEmailTemplate(id, {
        templateTitle: templateTitle,
        templateContent: templateContent,
      });

      navigate("/home");
    } catch (e) {
      console.error("Lỗi khi cập nhật template: ", e);
      setError("Cập nhật template thất bại. Vui lòng thử lại");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="home-container">
      <div className="top-rectangle">
        {error && <p className="error-text">{error}</p>}

        {/* Đây là input cho nội dung template */}
        <textarea
          value={templateContent}
          onChange={(e) => setTemplateContent(e.target.value)}
          placeholder="Nhập nội dung template (ví dụ: Xin chào ${username}"
          className="template-input"
          rows={4}
        />

        <div className="template-email-btn">
          {/* Nhập tên template email */}
          <input
            placeholder="Nhập tên template email"
            value={templateTitle}
            onChange={(e) => setTemplateTitle(e.target.value)}
          />

          {/* Tạo template email */}
          <button onClick={handleUpdateTemplate} className="create-button">
            Sửa Template Email
          </button>
        </div>
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        Đăng xuất
      </button>
    </div>
  );
}

export default Update;
