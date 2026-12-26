import { useState, type ChangeEvent, type FormEvent } from "react";

interface AuthSectionProps {
  signupUsername: string;
  signupEmail: string;
  signupPassword: string;
  loginUsername: string;
  loginPassword: string;
  isLoading: boolean;
  handleSignup: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  handleLogin: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  handleClearSignup: () => void;
  handleClearLogin: () => void;
  handleSignupUsernameChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleSignupEmailChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleSignupPasswordChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleLoginUsernameChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleLoginPasswordChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export default function AuthSection({
  signupUsername,
  signupEmail,
  signupPassword,
  loginUsername,
  loginPassword,
  isLoading,
  handleSignup,
  handleLogin,
  handleClearSignup,
  handleClearLogin,
  handleSignupUsernameChange,
  handleSignupEmailChange,
  handleSignupPasswordChange,
  handleLoginUsernameChange,
  handleLoginPasswordChange,
}: AuthSectionProps) {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");

  return (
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
  );
}
