import useAuth from "./hooks/useAuth";
import AuthSection from "./components/AuthSection";
import SnowToggle from "./components/SnowToggle";
import Footer from "./components/Footer";
import LiveClock from "./components/LiveClock";
import {getGreeting} from "./utils/greeting";
import ThemeToggle from "./components/ThemeToggle";
import Taskbar from "./components/Taskbar";

export default function App() {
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
      
       <ThemeToggle />

       <main className="container">
        <LiveClock />
        <h1>WebOS</h1>

        {loggedInUser ? (
          <section className="desktop-placeholder">
            <h2>{getGreeting()}, {loggedInUser}</h2>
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
          <AuthSection
            signupUsername={signupUsername}
            signupEmail={signupEmail}
            signupPassword={signupPassword}
            loginUsername={loginUsername}
            loginPassword={loginPassword}
            isLoading={isLoading}
            handleSignup={handleSignup}
            handleLogin={handleLogin}
            handleClearSignup={handleClearSignup}
            handleClearLogin={handleClearLogin}
            handleSignupUsernameChange={handleSignupUsernameChange}
            handleSignupEmailChange={handleSignupEmailChange}
            handleSignupPasswordChange={handleSignupPasswordChange}
            handleLoginUsernameChange={handleLoginUsernameChange}
            handleLoginPasswordChange={handleLoginPasswordChange}
          />
        )}

        {message && <p className="message">{message}</p>}
      </main>
      {loggedInUser && <Taskbar username={loggedInUser} onLogout={handleLogout} />}
      <Footer />
    </>
  );
}
