import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav style={{ display: "flex", gap: 20, padding: 10, borderBottom: "1px solid #ccc" }}>
      <div style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
        BlogLogo
      </div>
      <NavLink
        to="/"
        style={(navData) => ({ fontWeight: navData.isActive ? "bold" : "normal" })}
      >
        Trang chủ
      </NavLink>
      <NavLink
        to="/posts/create"
        style={(navData) => ({ fontWeight: navData.isActive ? "bold" : "normal" })}
      >
        Viết bài
      </NavLink>
    </nav>
  );
};

export default Navbar;
