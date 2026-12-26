import useAuth from "./hooks/useAuth";
import AuthSection from "./components/AuthSection";
import SnowToggle from "./components/SnowToggle";
const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    return "Good morning";
  }
  if (hour >= 12 && hour < 17) {
    return "Good afternoon";
  }
  return "Good evening";
};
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

      <main className="container">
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
    </>
  );
}
