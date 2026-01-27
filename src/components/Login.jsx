import { useNavigate } from "react-router-dom";
import "./styles/Login.css";

const Login = () => {
  const navigate = useNavigate();

  const switchToSignup = () => {
    navigate("/signup");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-left">
          <h2>Login</h2>
          <p>Get access to your Orders, Wishlist and Recommendations</p>
          <img
            src="https://img1a.flixcart.com/www/linchpin/fk-cp-zion/img/login_img_c4a81e.png"
            alt="login"
          />
        </div>

        <div className="login-right">
          <input type="text" placeholder="Enter Mobile number" className="login-input" />
          <button className="continue-btn">CONTINUE</button>
          <p>
            New to Flipkart?{" "}
            <span onClick={switchToSignup}>Sign Up</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
