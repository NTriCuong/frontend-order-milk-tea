import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authLogin } from "../../axios/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // demo: chỉ lấy dữ liệu từ form, không gọi API
    console.log({ email, pass });
    Api();
  };

const Api = async () => {
    try {
      const res = await authLogin.post("", {
        userName: email,
        password: pass,
      });
      const {user, message, accessToken, refreshToken} = res.data;
      console.log(accessToken);
      console.log(refreshToken);
      
      
      // luư access và refresh token vào session
      sessionStorage.setItem("accessToken", accessToken);
      sessionStorage.setItem("refreshToken", refreshToken);
      // (tuỳ chọn) lưu user để reload vẫn còn
      sessionStorage.setItem("user", JSON.stringify(user)); 
          navigate('/order');
      console.log("message", message);
    } catch (error) {
      console.error("error", error);
      alert(error.response.data.message);
    }
  };

  return (
    <div style={styles.wrap}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.title}>Login</h2>

        <label style={styles.label}>Email</label>
        <input
          style={styles.input}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="example@gmail.com"
        />

        <label style={styles.label}>Password</label>
        <input
          style={styles.input}
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="••••••••"
        />

        <button style={styles.btn} type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

const styles = {
  wrap: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: 16,
  },
  form: {
    width: 320,
    display: "grid",
    gap: 10,
    padding: 18,
    border: "1px solid rgba(0,0,0,0.12)",
    borderRadius: 12,
  },
  title: { margin: 0, marginBottom: 8 },
  label: { fontSize: 14, fontWeight: 600 },
  input: {
    height: 40,
    padding: "0 12px",
    borderRadius: 10,
    border: "1px solid rgba(0,0,0,0.18)",
    outline: "none",
  },
  btn: {
    height: 40,
    border: 0,
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 700,
  },
};
