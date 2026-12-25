import { useState } from "react";
import useAuth from "./hooks/useAuth";
import SnowToggle from "./SnowToggle";

export default function App() {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const {
    loggedInUser,
    signupUsername,
    signupEmail,
    signupPassword,
    loginUsername,
    loginPassword,
    message,
    isLoading,
    handleSignup,
    handleLogin,
    handleClearSignup,
    handleClearLogin,
    handleDeleteAccount,
    handleLogout,
    handleSignupUsernameChange,
    handleSignupEmailChange,
    handleSignupPasswordChange,
    handleLoginUsernameChange,
    handleLoginPasswordChange,
  } = useAuth();

  return (
    <>
      <SnowToggle />

      <main className="container">
        <h1>WebOS</h1>

        {loggedInUser ? (
          <section className="desktop-placeholder">
            <h2>Welcome, {loggedInUser}</h2>
            <p>Your WebOS desktop will live here.</p>

            <button type="button" onClick={handleLogout}>
              Logout
            </button>

            <button
              type="button"
              onClick={handleDeleteAccount}
              disabled={isLoading}
            >
              {isLoading ? "Please wait..." : "Delete Account"}
            </button>
          </section>
        ) : (
          <section>
            <div className="auth-tabs" role="tablist" aria-label="Authentication">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "login"}
                className={`auth-tab${activeTab === "login" ? " active" : ""}`}
                onClick={() => setActiveTab("login")}
              >
                Login
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "signup"}
                className={`auth-tab${activeTab === "signup" ? " active" : ""}`}
                onClick={() => setActiveTab("signup")}
              >
                Signup
              </button>
            </div>

            {activeTab === "signup" ? (
              <>
                <h2>Signup</h2>

                <form onSubmit={handleSignup}>
                  <input
                    type="text"
                    placeholder="Username"
                    value={signupUsername}
                    onChange={handleSignupUsernameChange}
                    required
                  />

                  <input
                    type="email"
                    placeholder="Email"
                    value={signupEmail}
                    onChange={handleSignupEmailChange}
                    required
                  />

                  <input
                    type="password"
                    placeholder="Password"
                    value={signupPassword}
                    onChange={handleSignupPasswordChange}
                    required
                  />

                  <button type="submit" disabled={isLoading}>
                    {isLoading ? "Please wait..." : "Signup"}
                  </button>

                  <button type="button" onClick={handleClearSignup}>
                    Clear
                  </button>
                </form>
              </>
            ) : (
              <>
                <h2>Login</h2>

                <form onSubmit={handleLogin}>
                  <input
                    type="text"
                    placeholder="Username or email"
                    value={loginUsername}
                    onChange={handleLoginUsernameChange}
                    required
                  />

                  <input
                    type="password"
                    placeholder="Password"
                    value={loginPassword}
                    onChange={handleLoginPasswordChange}
                    required
                  />

                  <button type="submit" disabled={isLoading}>
                    {isLoading ? "Please wait..." : "Login"}
                  </button>

                  <button type="button" onClick={handleClearLogin}>
                    Clear
                  </button>
                </form>
              </>
            )}
          </section>
        )}

        {message && <p className="message">{message}</p>}
      </main>
    </>
  );
}
