import "./styles/Login.css";

const Login = ({ switchToSignup }) => {
  return (
    <div className="login-page">
      <div className="login-card">
        {/* Left */}
        <div className="login-left">
          <h2>Login</h2>
          <p>
            Get access to your <br />
            Orders, Wishlist and <br />
            Recommendations
          </p>
          <img
            src="https://img1a.flixcart.com/www/linchpin/fk-cp-zion/img/login_img_c4a81e.png"
            alt="login"
          />
        </div>

        {/* Right */}
        <div className="login-right">
          <input
            type="text"
            placeholder="Enter Email/Mobile number"
            className="login-input"
          />

          <p className="terms">
            By continuing, you agree to Flipkart's{" "}
            <span>Terms of Use</span> and <span>Privacy Policy</span>.
          </p>

          <button className="otp-btn">Request OTP</button>

          <p className="signup">
            New to Flipkart?{" "}
            <span onClick={switchToSignup}>Create an account</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
