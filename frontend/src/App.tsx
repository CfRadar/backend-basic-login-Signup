import { FormEvent, useEffect, useState } from "react";
import { fetchCurrentUser, loginUser, signupUser } from "./api/auth";
import SnowToggle from "./SnowToggle";

export default function App() {
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const [signupUsername, setSignupUsername] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  useEffect(function () {
    async function checkSavedLogin() {
      const token = localStorage.getItem("token");
      if (!token) {
        return;
      }

      try {
        const result = await fetchCurrentUser(token);
        if (!result.ok || !result.data.user) {
          localStorage.removeItem("token");
          return;
        }
        setLoggedInUser(result.data.user.username);
      } catch {
        setMessage("Could not connect to server.");
      }
    }

    checkSavedLogin();
  }, []);

  async function handleSignup(event: FormEvent) {
    event.preventDefault();
    setMessage("");
    setIsLoading(true);

    try {
      const result = await signupUser(
        signupUsername,
        signupEmail,
        signupPassword
      );

      if (!result.ok || !result.data.token || !result.data.user) {
      setMessage(result.data.message || "Signup failed");
      return;
      }

      localStorage.setItem("token", result.data.token);
      setLoggedInUser(result.data.user.username);
      setSignupUsername("");
      setSignupEmail("");
      setSignupPassword("");
      setMessage("Account created and logged in.");
    } catch {
     setMessage("Could not connect to server.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleLogin(event: FormEvent) {
    event.preventDefault();
    setMessage("");
    setIsLoading(true);

    try {
      const result = await loginUser(loginUsername, loginPassword);
      if (!result.ok || !result.data.token || !result.data.user) {
        setMessage(result.data.message || "Login failed");
        return;
      }

      localStorage.setItem("token", result.data.token);
      setLoggedInUser(result.data.user.username);
      setLoginUsername("");
      setLoginPassword("");
      setMessage("Logged in.");
    } catch {
      setMessage("Could not connect to server.");
    }finally {
      setIsLoading(false);
    }
  }

  function handleClearSignup() {
  setSignupUsername("");
  setSignupEmail("");
  setSignupPassword("");
  setMessage("");
  }
  function handleClearLogin() {
    setLoginUsername("");
    setLoginPassword("");
    setMessage("");
  }


 
  function handleLogout() {
    localStorage.removeItem("token");
    setLoggedInUser(null);
    setMessage("Logged out.");
  }

  return (
    <>
      <SnowToggle />
    <main className="container">
      <h1>WebOS</h1>
      {loggedInUser ? (
         // login view
        <section className="desktop-placeholder">
          <h2>Welcome, {loggedInUser}</h2>
          <p>Your WebOS desktop will live here.</p>
          <button type="button" onClick={handleLogout}>
            Logout
          </button>
        </section>
      ) : (
        // logout view
        <section>
          <div className="auth-tabs" role="tablist" aria-label="Authentication">
  <button
    type="button"
    role="tab"
    aria-selected={activeTab === "login"}
    className={`auth-tab${activeTab === "login" ? " active" : ""}`}
    onClick={() => { setActiveTab("login"); setMessage(""); }}
  >
    Login
  </button>
  <button
    type="button"
    role="tab"
    aria-selected={activeTab === "signup"}
    className={`auth-tab${activeTab === "signup" ? " active" : ""}`}
    onClick={() => { setActiveTab("signup"); setMessage(""); }}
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
              onChange={(e) => setSignupUsername(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={signupEmail}
              onChange={(e) => setSignupEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={signupPassword}
              onChange={(e) => setSignupPassword(e.target.value)}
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
              onChange={(e) => setLoginUsername(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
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
