import { useNavigate } from "react-router-dom";
import "./styles/Signup.css";

const Signup = () => {
  const navigate = useNavigate();

  const switchToLogin = () => {
    navigate("/login");
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        {/* Left side */}
        <div className="signup-left">
          <h2>Looks like you're new here!</h2>
          <p>Sign up with your mobile number to get started</p>
          <img
            src="https://img1a.flixcart.com/www/linchpin/fk-cp-zion/img/login_img_c4a81e.png"
            alt="signup"
          />
        </div>

        {/* Right side */}
        <div className="signup-right">
          <input
            type="text"
            placeholder="Enter Mobile number"
            className="signup-input"
          />
          <p className="terms">
            By continuing, you agree to Flipkart's{" "}
            <span>Terms of Use</span> and <span>Privacy Policy</span>.
          </p>
          <button className="continue-btn">CONTINUE</button>
          <button className="login-btn" onClick={switchToLogin}>
            Existing User? Log in
          </button>
        </div>
      </div>
    </div>
  );
};

export default Signup;
