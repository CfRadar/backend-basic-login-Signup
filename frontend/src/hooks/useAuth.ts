
import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  fetchCurrentUser,
  loginUser,
  signupUser,
  deleteAccount,
} from "../api/auth";

export default function useAuth() {
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);

  const [signupUsername, setSignupUsername] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function checkSavedLogin() {
      const token = localStorage.getItem("token");

      if (!token) return;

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

  async function handleSignup(event: FormEvent<HTMLFormElement>) {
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

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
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
    } finally {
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

  async function handleDeleteAccount() {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete your account?"
    );

    if (!confirmed) return;

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please log in again.");
      setLoggedInUser(null);
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const result = await deleteAccount(token);

      if (!result.ok) {
        setMessage(result.data.message || "Account deletion failed.");
        return;
      }

      localStorage.removeItem("token");
      setLoggedInUser(null);
      setMessage("Your account has been deleted successfully.");
    } catch {
      setMessage("Could not connect to server.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setLoggedInUser(null);
    setMessage("Logged out.");
  }

  function handleSignupUsernameChange(event: ChangeEvent<HTMLInputElement>) {
    setSignupUsername(event.target.value);
  }

  function handleSignupEmailChange(event: ChangeEvent<HTMLInputElement>) {
    setSignupEmail(event.target.value);
  }

  function handleSignupPasswordChange(event: ChangeEvent<HTMLInputElement>) {
    setSignupPassword(event.target.value);
  }

  function handleLoginUsernameChange(event: ChangeEvent<HTMLInputElement>) {
    setLoginUsername(event.target.value);
  }

  function handleLoginPasswordChange(event: ChangeEvent<HTMLInputElement>) {
    setLoginPassword(event.target.value);
  }

  return {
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
  };
}
