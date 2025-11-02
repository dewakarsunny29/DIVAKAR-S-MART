import React, { useState, useEffect } from "react";
import { FaEye, FaEyeSlash, FaGoogle, FaFacebook, FaCheck, FaTimes } from "react-icons/fa";

const Login = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  // Signup states
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPhone, setSignupPhone] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirmPassword, setSignupConfirmPassword] = useState("");
  const [signupShowPassword, setSignupShowPassword] = useState(false);
  const [signupShowConfirmPassword, setSignupShowConfirmPassword] = useState(false);
  
  // Forgot Password states
  const [forgotEmail, setForgotEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [isResetCodeSent, setIsResetCodeSent] = useState(false);
  const [isPasswordReset, setIsPasswordReset] = useState(false);
  
  // Verification code states
  const [verificationCode, setVerificationCode] = useState("");
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [countdown, setCountdown] = useState(0);

  // Validation states
  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState("");

  // Email validation state
  const [emailStatus, setEmailStatus] = useState(""); // "available", "taken", "checking"

  // Store registered users in localStorage
  const [registeredUsers, setRegisteredUsers] = useState([]);

  // Load users from localStorage on component mount
  useEffect(() => {
    const savedUsers = localStorage.getItem('registeredUsers');
    if (savedUsers) {
      setRegisteredUsers(JSON.parse(savedUsers));
    }
    
    // Load remembered credentials
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    const rememberedPassword = localStorage.getItem('rememberedPassword');
    if (rememberedEmail) {
      setEmail(rememberedEmail);
      setRememberMe(true);
    }
    if (rememberedPassword && rememberedEmail) {
      setPassword(rememberedPassword);
    }
  }, []);

  // Save users to localStorage whenever registeredUsers changes
  useEffect(() => {
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  // Enhanced email validation with real-time checking
  useEffect(() => {
    if (showSignup && signupEmail) {
      checkEmailAvailability(signupEmail);
    }
  }, [signupEmail, showSignup]);

  // Enhanced email availability check
  const checkEmailAvailability = (email) => {
    if (!validateEmail(email)) {
      setEmailStatus("invalid");
      return;
    }

    setEmailStatus("checking");
    
    // Simulate API call delay
    setTimeout(() => {
      const emailExists = registeredUsers.find(user => 
        user.email.toLowerCase() === email.toLowerCase()
      );
      
      if (emailExists) {
        setEmailStatus("taken");
      } else {
        setEmailStatus("available");
      }
    }, 500);
  };

  // Password strength checker
  const checkPasswordStrength = (password) => {
    if (password.length === 0) return "";
    if (password.length < 6) return "Weak";
    
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    const strengthCount = [hasUpperCase, hasLowerCase, hasNumbers, hasSpecialChar].filter(Boolean).length;
    
    if (strengthCount === 4) return "Very Strong";
    if (strengthCount === 3) return "Strong";
    if (strengthCount === 2) return "Medium";
    return "Weak";
  };

  // Send verification code
  const sendVerificationCode = () => {
    if (!signupPhone) {
      setErrors({...errors, phone: "Please enter phone number first"});
      return;
    }

    // Check if phone already registered
    const phoneExists = registeredUsers.find(user => user.phone === signupPhone);
    if (phoneExists) {
      setErrors({...errors, phone: "Phone number already registered"});
      return;
    }

    // Simulate sending code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    alert(`Verification code sent to ${signupPhone}: ${code} (This is a demo)`);
    
    setIsCodeSent(true);
    setCountdown(60);
    
    // Countdown timer
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Verify code
  const verifyCode = () => {
    if (verificationCode.length !== 6) {
      setErrors({...errors, code: "Code must be 6 digits"});
      return;
    }
    
    setIsVerified(true);
    setErrors({...errors, code: ""});
    alert("Phone number verified successfully!");
  };

  // Forgot Password functionality
  const handleForgotPassword = () => {
    setShowForgotPassword(true);
  };

  const sendResetCode = () => {
    if (!forgotEmail) {
      setErrors({...errors, forgotEmail: "Please enter your email address"});
      return;
    }

    if (!validateEmail(forgotEmail)) {
      setErrors({...errors, forgotEmail: "Please enter a valid email"});
      return;
    }

    // Check if email exists
    const userExists = registeredUsers.find(user => user.email === forgotEmail);
    if (!userExists) {
      setErrors({...errors, forgotEmail: "Email not registered"});
      return;
    }

    // Simulate sending reset code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    alert(`Password reset code sent to ${forgotEmail}: ${code} (This is a demo)`);
    
    setIsResetCodeSent(true);
    setErrors({});
  };

  const resetPassword = () => {
    const newErrors = {};

    if (!resetCode) {
      newErrors.resetCode = "Reset code is required";
    } else if (resetCode.length !== 6) {
      newErrors.resetCode = "Code must be 6 digits";
    }

    if (!newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters";
    }

    if (!confirmNewPassword) {
      newErrors.confirmNewPassword = "Please confirm your password";
    } else if (newPassword !== confirmNewPassword) {
      newErrors.confirmNewPassword = "Passwords do not match";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Update password in registered users
    const updatedUsers = registeredUsers.map(user => {
      if (user.email === forgotEmail) {
        return { ...user, password: newPassword };
      }
      return user;
    });

    setRegisteredUsers(updatedUsers);
    setIsPasswordReset(true);
    setErrors({});
    
    setTimeout(() => {
      setShowForgotPassword(false);
      setIsPasswordReset(false);
      setIsResetCodeSent(false);
      setForgotEmail("");
      setResetCode("");
      setNewPassword("");
      setConfirmNewPassword("");
      alert("Password reset successfully! Please login with your new password.");
    }, 2000);
  };

  // Validation functions
  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone) => {
    return /^\d{10}$/.test(phone.replace(/\D/g, ''));
  };

  // Login function
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Handle Remember Me
    if (rememberMe) {
      localStorage.setItem('rememberedEmail', email);
      localStorage.setItem('rememberedPassword', password);
    } else {
      localStorage.removeItem('rememberedEmail');
      localStorage.removeItem('rememberedPassword');
    }

    // Check if user exists and credentials match
    const user = registeredUsers.find(user => user.email === email && user.password === password);
    
    if (user) {
      setErrors({});
      alert(`Welcome back, ${user.name}!`);
      onLoginSuccess(user);
    } else {
      const emailExists = registeredUsers.find(user => user.email === email);
      if (emailExists) {
        newErrors.password = "Incorrect password";
      } else {
        newErrors.email = "Email not registered. Please sign up first.";
      }
      setErrors(newErrors);
    }
  };

  // Enhanced Signup function with strict email uniqueness
  const handleSignupSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!signupName.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!signupEmail) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(signupEmail)) {
      newErrors.email = "Please enter a valid email";
    } else if (emailStatus === "taken") {
      newErrors.email = "This email is already registered. Please use a different email or login.";
    } else if (emailStatus !== "available") {
      newErrors.email = "Please check your email address";
    }

    if (!signupPhone) {
      newErrors.phone = "Phone number is required";
    } else if (!validatePhone(signupPhone)) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    } else if (!isVerified) {
      newErrors.phone = "Please verify your phone number";
    } else {
      const phoneExists = registeredUsers.find(user => user.phone === signupPhone);
      if (phoneExists) {
        newErrors.phone = "Phone number already registered";
      }
    }

    if (!signupPassword) {
      newErrors.password = "Password is required";
    } else if (signupPassword.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!signupConfirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (signupPassword !== signupConfirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Final check - ensure email is not taken (double verification)
    const finalEmailCheck = registeredUsers.find(user => 
      user.email.toLowerCase() === signupEmail.toLowerCase()
    );
    if (finalEmailCheck) {
      newErrors.email = "This email was just registered. Please try a different email.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newUser = {
      id: Date.now(),
      name: signupName,
      email: signupEmail,
      phone: signupPhone,
      password: signupPassword,
      createdAt: new Date().toISOString()
    };

    setRegisteredUsers(prevUsers => [...prevUsers, newUser]);
    setErrors({});
    alert(`Account created successfully! Welcome, ${signupName}`);
    onLoginSuccess(newUser);
    
    setShowSignup(false);
    resetSignupForm();
  };

  const resetSignupForm = () => {
    setSignupName("");
    setSignupEmail("");
    setSignupPhone("");
    setSignupPassword("");
    setSignupConfirmPassword("");
    setVerificationCode("");
    setIsCodeSent(false);
    setIsVerified(false);
    setCountdown(0);
    setErrors({});
    setPasswordStrength("");
    setEmailStatus("");
  };

  const handleGoogleSignup = () => window.open("https://accounts.google.com/signup", "_blank");
  const handleFacebookSignup = () => window.open("https://www.facebook.com/", "_blank");

  const getPasswordStrengthColor = () => {
    switch (passwordStrength) {
      case "Very Strong": return "#27ae60";
      case "Strong": return "#2ecc71";
      case "Medium": return "#f39c12";
      case "Weak": return "#e74c3c";
      default: return "#ccc";
    }
  };

  const getEmailStatusIcon = () => {
    switch (emailStatus) {
      case "available":
        return <FaCheck color="#27ae60" />;
      case "taken":
        return <FaTimes color="#e74c3c" />;
      case "checking":
        return <div style={styles.loadingSpinner}></div>;
      case "invalid":
        return <FaTimes color="#e74c3c" />;
      default:
        return null;
    }
  };

  const getEmailStatusText = () => {
    switch (emailStatus) {
      case "available":
        return "Email is available";
      case "taken":
        return "Email already registered";
      case "checking":
        return "Checking email availability...";
      case "invalid":
        return "Invalid email format";
      default:
        return "";
    }
  };

  const getEmailStatusColor = () => {
    switch (emailStatus) {
      case "available": return "#27ae60";
      case "taken": return "#e74c3c";
      case "checking": return "#f39c12";
      case "invalid": return "#e74c3c";
      default: return "#666";
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.squareBox}>
        {showForgotPassword ? (
          <>
            <h2 style={styles.title}>Reset Password</h2>
            <p style={styles.subtitle}>Enter your email to reset password</p>
            
            <form style={styles.form}>
              {!isResetCodeSent ? (
                <>
                  <div style={styles.inputGroup}>
                    <input
                      style={{ ...styles.input, ...(errors.forgotEmail && styles.inputError) }}
                      type="email"
                      placeholder="Enter your email"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                    />
                    {errors.forgotEmail && <span style={styles.errorText}>{errors.forgotEmail}</span>}
                  </div>
                  
                  <button 
                    type="button" 
                    style={styles.button}
                    onClick={sendResetCode}
                  >
                    Send Reset Code
                  </button>
                </>
              ) : !isPasswordReset ? (
                <>
                  <div style={styles.inputGroup}>
                    <input
                      style={{ ...styles.input, ...(errors.resetCode && styles.inputError) }}
                      type="text"
                      placeholder="Enter 6-digit reset code"
                      value={resetCode}
                      onChange={(e) => setResetCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      maxLength={6}
                    />
                    {errors.resetCode && <span style={styles.errorText}>{errors.resetCode}</span>}
                  </div>
                  
                  <div style={styles.inputGroup}>
                    <input
                      style={{ ...styles.input, ...(errors.newPassword && styles.inputError) }}
                      type="password"
                      placeholder="New password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                    />
                    {errors.newPassword && <span style={styles.errorText}>{errors.newPassword}</span>}
                  </div>
                  
                  <div style={styles.inputGroup}>
                    <input
                      style={{ ...styles.input, ...(errors.confirmNewPassword && styles.inputError) }}
                      type="password"
                      placeholder="Confirm new password"
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                    />
                    {errors.confirmNewPassword && <span style={styles.errorText}>{errors.confirmNewPassword}</span>}
                  </div>
                  
                  <button 
                    type="button" 
                    style={styles.button}
                    onClick={resetPassword}
                  >
                    Reset Password
                  </button>
                </>
              ) : (
                <div style={styles.successMessage}>
                  <p style={styles.successText}>Password reset successfully!</p>
                </div>
              )}
              
              <div style={styles.switchText}>
                <span style={styles.switchLink} onClick={() => setShowForgotPassword(false)}>
                  Back to Login
                </span>
              </div>
            </form>
          </>
        ) : !showSignup ? (
          <>
            <h2 style={styles.title}>Login</h2>
            <p style={styles.subtitle}>Enter your credentials</p>
            
            <form onSubmit={handleLoginSubmit} style={styles.form}>
              <div style={styles.inputGroup}>
                <input
                  style={{ ...styles.input, ...(errors.email && styles.inputError) }}
                  type="text"
                  placeholder="Email or Phone"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && <span style={styles.errorText}>{errors.email}</span>}
              </div>
              
              <div style={styles.inputGroup}>
                <div style={styles.passwordWrapper}>
                  <input
                    style={{ ...styles.input, ...(errors.password && styles.inputError) }}
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <span style={styles.eyeIcon} onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
                {errors.password && <span style={styles.errorText}>{errors.password}</span>}
              </div>
              
              <div style={styles.rememberForgot}>
                <label style={styles.rememberMe}>
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    style={styles.checkbox}
                  />
                  Remember Me
                </label>
                <span style={styles.forgotLink} onClick={handleForgotPassword}>
                  Forgot Password?
                </span>
              </div>
              
              <button type="submit" style={styles.button}>Login</button>
            </form>

            <div style={styles.socialLogin}>
              <button style={{ ...styles.socialButton, ...styles.google }} onClick={handleGoogleSignup}>
                <FaGoogle /> Sign up with Google
              </button>
              <button style={{ ...styles.socialButton, ...styles.facebook }} onClick={handleFacebookSignup}>
                <FaFacebook /> Sign up with Facebook
              </button>
            </div>

            <div style={styles.switchText}>
              Don't have an account? <span style={styles.switchLink} onClick={() => setShowSignup(true)}>Create an Account / Sign Up</span>
            </div>
          </>
        ) : (
          <>
            <h2 style={styles.title}>Create New Account</h2>
            <p style={styles.subtitle}>Sign up to access the project</p>
            
            <form onSubmit={handleSignupSubmit} style={styles.form}>
              <div style={styles.inputGroup}>
                <input
                  style={{ ...styles.input, ...(errors.name && styles.inputError) }}
                  type="text"
                  placeholder="Full Name"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                />
                {errors.name && <span style={styles.errorText}>{errors.name}</span>}
              </div>

              <div style={styles.inputGroup}>
                <div style={styles.emailValidationContainer}>
                  <input
                    style={{ 
                      ...styles.input, 
                      ...(errors.email && styles.inputError),
                      paddingRight: "30px"
                    }}
                    type="email"
                    placeholder="Email Address"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                  />
                  {signupEmail && (
                    <span style={styles.emailStatusIcon}>
                      {getEmailStatusIcon()}
                    </span>
                  )}
                </div>
                {signupEmail && emailStatus && (
                  <div style={{...styles.emailStatusText, color: getEmailStatusColor()}}>
                    {getEmailStatusText()}
                  </div>
                )}
                {errors.email && <span style={styles.errorText}>{errors.email}</span>}
              </div>

              <div style={styles.inputGroup}>
                <div style={styles.phoneVerificationContainer}>
                  <input
                    style={{ 
                      ...styles.input, 
                      ...(errors.phone && styles.inputError),
                      paddingRight: isVerified ? "40px" : "10px"
                    }}
                    type="tel"
                    placeholder="Phone Number (10 digits)"
                    value={signupPhone}
                    onChange={(e) => {
                      setSignupPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                      setIsVerified(false);
                      setIsCodeSent(false);
                      setErrors({...errors, phone: ""});
                    }}
                    disabled={isVerified}
                  />
                  {isVerified && (
                    <span style={styles.verifiedIcon}>
                      <FaCheck color="#27ae60" />
                    </span>
                  )}
                </div>
                {errors.phone && <span style={styles.errorText}>{errors.phone}</span>}
                
                {!isVerified && signupPhone.length === 10 && (
                  <div style={styles.verificationSection}>
                    {!isCodeSent ? (
                      <button 
                        type="button" 
                        style={styles.verifyButton}
                        onClick={sendVerificationCode}
                      >
                        Send Verification Code
                      </button>
                    ) : (
                      <div style={styles.codeInputGroup}>
                        <input
                          style={styles.codeInput}
                          type="text"
                          placeholder="Enter 6-digit code"
                          value={verificationCode}
                          onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                          maxLength={6}
                        />
                        <button 
                          type="button" 
                          style={styles.verifyCodeButton}
                          onClick={verifyCode}
                          disabled={verificationCode.length !== 6}
                        >
                          Verify
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div style={styles.inputGroup}>
                <div style={styles.passwordWrapper}>
                  <input
                    style={{ ...styles.input, ...(errors.password && styles.inputError) }}
                    type={signupShowPassword ? "text" : "password"}
                    placeholder="Password (min 6 characters)"
                    value={signupPassword}
                    onChange={(e) => {
                      setSignupPassword(e.target.value);
                      setPasswordStrength(checkPasswordStrength(e.target.value));
                    }}
                  />
                  <span style={styles.eyeIcon} onClick={() => setSignupShowPassword(!signupShowPassword)}>
                    {signupShowPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
                {signupPassword && (
                  <div style={styles.passwordStrength}>
                    <span style={{ color: getPasswordStrengthColor(), fontWeight: 'bold' }}>
                      {passwordStrength}
                    </span>
                  </div>
                )}
                {errors.password && <span style={styles.errorText}>{errors.password}</span>}
              </div>

              <div style={styles.inputGroup}>
                <div style={styles.passwordWrapper}>
                  <input
                    style={{ ...styles.input, ...(errors.confirmPassword && styles.inputError) }}
                    type={signupShowConfirmPassword ? "text" : "password"}
                    placeholder="Confirm Password"
                    value={signupConfirmPassword}
                    onChange={(e) => setSignupConfirmPassword(e.target.value)}
                  />
                  <span style={styles.eyeIcon} onClick={() => setSignupShowConfirmPassword(!signupShowConfirmPassword)}>
                    {signupShowConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
                {errors.confirmPassword && <span style={styles.errorText}>{errors.confirmPassword}</span>}
              </div>

              <button 
                type="submit" 
                style={{
                  ...styles.button,
                  ...((emailStatus === "taken" || emailStatus === "checking" || !isVerified) && styles.buttonDisabled)
                }}
                disabled={emailStatus === "taken" || emailStatus === "checking" || !isVerified}
              >
                Create Account
              </button>
            </form>

            <div style={styles.switchText}>
              Already have an account? <span style={styles.switchLink} onClick={() => {setShowSignup(false); resetSignupForm();}}>Login Here</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Updated Styles with email validation styling
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    padding: "15px",
    background: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1470&q=80') no-repeat center center fixed",
    backgroundSize: "cover",
  },
  squareBox: {
    background: "rgba(255, 255, 255, 0.95)",
    padding: "25px",
    borderRadius: "8px",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
    width: "100%",
    maxWidth: "350px",
    minHeight: "auto",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    backdropFilter: "blur(5px)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  title: { 
    textAlign: "center", 
    margin: "0 0 8px 0",
    color: "#333",
    fontSize: "20px",
    fontWeight: "600",
  },
  subtitle: {
    textAlign: "center",
    color: "#666",
    fontSize: "12px",
    margin: "0 0 15px 0",
  },
  inputGroup: {
    marginBottom: "0",
  },
  input: { 
    width: "100%", 
    padding: "10px", 
    borderRadius: "5px", 
    border: "1px solid #ddd", 
    fontSize: "13px", 
    outline: "none",
    transition: "all 0.2s ease",
    boxSizing: "border-box",
  },
  inputError: {
    borderColor: "#e74c3c",
    backgroundColor: "#fdf2f2"
  },
  errorText: {
    color: "#e74c3c",
    fontSize: "11px",
    marginTop: "3px",
    display: "block",
  },
  button: { 
    width: "100%", 
    padding: "10px", 
    borderRadius: "5px", 
    border: "none", 
    backgroundColor: "#4CAF50", 
    color: "#fff", 
    fontWeight: "600", 
    cursor: "pointer",
    fontSize: "13px",
    transition: "all 0.2s ease",
    marginTop: "8px",
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
    cursor: "not-allowed",
  },
  passwordWrapper: { 
    position: "relative" 
  },
  eyeIcon: { 
    position: "absolute", 
    right: "10px", 
    top: "50%", 
    transform: "translateY(-50%)", 
    cursor: "pointer", 
    color: "#666",
    fontSize: "14px",
  },
  rememberForgot: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "12px",
  },
  rememberMe: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    color: "#666",
  },
  checkbox: {
    margin: "0",
    transform: "scale(0.9)",
  },
  forgotLink: { 
    color: "#666", 
    cursor: "pointer", 
    textDecoration: "none",
    fontSize: "12px",
  },
  switchText: { 
    textAlign: "center", 
    marginTop: "15px", 
    fontSize: "12px",
    color: "#666",
  },
  switchLink: { 
    color: "#4CAF50", 
    cursor: "pointer", 
    textDecoration: "underline", 
    marginLeft: "4px",
    fontWeight: "600",
  },
  socialLogin: { 
    display: "flex", 
    flexDirection: "column", 
    gap: "8px", 
    marginTop: "15px" 
  },
  socialButton: { 
    display: "flex", 
    alignItems: "center", 
    justifyContent: "center", 
    gap: "6px", 
    padding: "8px", 
    borderRadius: "5px", 
    fontWeight: "500", 
    fontSize: "12px", 
    cursor: "pointer", 
    border: "none",
    transition: "all 0.2s ease",
  },
  google: { 
    backgroundColor: "#fff", 
    color: "#4285F4", 
    border: "1px solid #ddd",
  },
  facebook: { 
    backgroundColor: "#1877f2", 
    color: "#fff",
  },
  phoneVerificationContainer: {
    position: "relative"
  },
  verifiedIcon: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    fontSize: "14px"
  },
  emailValidationContainer: {
    position: "relative"
  },
  emailStatusIcon: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    fontSize: "12px"
  },
  emailStatusText: {
    fontSize: "10px",
    marginTop: "2px",
    textAlign: "center",
    fontWeight: "500",
  },
  loadingSpinner: {
    width: "12px",
    height: "12px",
    border: "2px solid #f3f3f3",
    borderTop: "2px solid #3498db",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
  verificationSection: {
    marginTop: "6px"
  },
  verifyButton: {
    padding: "6px 10px",
    backgroundColor: "#2196F3",
    color: "white",
    border: "none",
    borderRadius: "3px",
    cursor: "pointer",
    fontSize: "11px",
    fontWeight: "500",
  },
  codeInputGroup: {
    display: "flex",
    gap: "6px",
    alignItems: "center",
  },
  codeInput: {
    flex: "1",
    padding: "6px",
    border: "1px solid #ddd",
    borderRadius: "3px",
    fontSize: "11px",
  },
  verifyCodeButton: {
    padding: "6px 10px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "3px",
    cursor: "pointer",
    fontSize: "11px",
    fontWeight: "500",
  },
  passwordStrength: {
    fontSize: "11px",
    marginTop: "3px",
    textAlign: "center",
  },
  successMessage: {
    textAlign: "center",
    padding: "15px",
  },
  successText: {
    color: "#4CAF50",
    fontWeight: "600",
    fontSize: "13px",
  }
};

// Add CSS animation for loading spinner
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`, styleSheet.cssRules.length);

export default Login;