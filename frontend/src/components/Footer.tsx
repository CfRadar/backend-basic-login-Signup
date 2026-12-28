export default function Footer() {
  return (
    <footer
      style={{ 
        position: "relative",
        zIndex: 1,
        marginTop: "24px",
        textAlign: "center",
        fontSize: "13px",
        color: "rgba(240, 244, 248, 0.75)",
      }}
    >
      <span>WebOS Starter v0.1.0</span>
      {" · "}
      <a href="https://github.com/CfRadar/backend-basic-login-Signup" target="_blank" rel="noreferrer"
        style={{ color: "#93c5fd", textDecoration: "none" }}
      >
        GitHub
      </a>
    </footer>
  );
}
