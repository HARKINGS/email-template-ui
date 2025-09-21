import { useEffect, useState } from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";
import {
  createEmailTemplate,
  deleteEmailTemplate,
  getAllEmailTemplates,
} from "../../service/api";

const Home = () => {
  const navigate = useNavigate();

  // State cho form tạo mới
  const [templateTitle, setTemplateTitle] = useState("");
  const [templateContent, setTemplateContent] = useState("");
  // State chứa danh sách template từ server
  const [templates, setTemplates] = useState([]);
  // State cho thông báo/lỗi
  const [notification, setNotification] = useState("");

  const fetchTemplates = async () => {
    try {
      const response = await getAllEmailTemplates();
      if (response.data.result) setTemplates(response.data.result);
    } catch (error) {
      console.error("Không load được danh sách template: ", error);
      setNotification("Không thể tải danh sách template!");
    }
  };

  // 1. Lấy dữ liệu từ SERVER khi vào trang
  useEffect(() => {
    fetchTemplates();
  }, []); // Đảm bảo chỉ gọi 1 lần khi vào trang

  const handleCreateTemplate = async (e) => {
    e.preventDefault();

    if (!templateContent.trim() || !templateTitle.trim()) {
      setNotification("Tên và nội dung template 0 dc để trống");
      return;
    }

    setNotification(""); // Xoá thông báo cũ

    try {
      const response = await createEmailTemplate({
        templateTitle,
        templateContent,
      });

      setNotification(
        `Tạo template thành công! ID: ${response.data.result.id}`
      );

      // Cập nhật state để UI hiển thị template mới
      fetchTemplates();

      // Reset form
      setTemplateContent("");
      setTemplateTitle("");
    } catch (error) {
      console.error("Lỗi khi tạo template: ", error);
      setNotification("Tạo template thất bại. Vui lòng thử lại sau!");
    }
  };

  const handleDeleteTemplate = async (id) => {
    // option: confirm dialog
    if (!window.confirm("Bạn có chắc muốn xoá template này?")) return;

    try {
      await deleteEmailTemplate(id);
      setNotification("Xoá template thành công");
      fetchTemplates();
    } catch (err) {
      console.error("Lỗi khi xóa template: ", err);
      setNotification("Xóa template thất bại!");
    }
  };

  return (
    <div className="home-container">
      <div className="top-rectangle">
        {notification && <p className="error-text">{notification}</p>}

        {/* Đây là input cho nội dung template */}
        <textarea
          value={templateContent}
          onChange={(e) => setTemplateContent(e.target.value)}
          placeholder="Nhập nội dung template (ví dụ: Xin chào ${username})"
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
          <button onClick={handleCreateTemplate} className="create-button">
            Tạo Template Email
          </button>

          {/* Gửi mẫu template email */}
          <button onClick={() => navigate("/mail")} className="navigate-button">
            Gửi mẫu Email
          </button>
        </div>
      </div>

      <div className="bottom-rectangle">
        <div className="templates-header">
          <span>Danh sách Email Template</span>
          <input type="text" placeholder="Tìm kiếm" className="search-input" />
        </div>

        <div className="templates-list">
          {templates.length === 0 ? (
            <p>Chưa có template nào</p>
          ) : (
            templates.map((template) => (
              // 1. Áp dụng style mới cho thẻ bao ngoài cùng
              <div key={template.id} className="template-item">
                {/* 2. Nhóm toàn bộ thông tin bên trái vào 1 div */}
                <input type="checkbox" />
                <div className="template-info">
                  <span className="template-id">ID: {template.id}</span>
                  <h4 className="template-title">{template.templateTitle}</h4>
                  <p className="template-content">{template.templateContent}</p>
                </div>

                {/* Nhóm các nút điều khiển phải vào một div */}
                <div className="template-actions">
                  <button
                    className="update-button"
                    onClick={() =>
                      navigate(`/update/${template.id}`, { state: template })
                    }
                  >
                    Update
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => handleDeleteTemplate(template.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <button className="logout-btn" onClick={() => navigate("/")}>
        Đăng xuất
      </button>
    </div>
  );
};

export default Home;
