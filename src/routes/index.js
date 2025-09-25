import EditorHTML from "../pages/Editor";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Mail from "../pages/Mail";
import Update from "../pages/Update";

// Routes mà bất kỳ ai cũng có thể truy cập
const publicRoutes = [{ path: "/", component: Login }];

// Routes yêu cầu người dùng phải đăng nhập để truy cập
const privateRoutes = [
  { path: "/home", component: Home },
  { path: "/mail", component: Mail },
  { path: "/update/:id", component: Update },
  { path: "/editor", component: EditorHTML },
];

export { publicRoutes, privateRoutes };
