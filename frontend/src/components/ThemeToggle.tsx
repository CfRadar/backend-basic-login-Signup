import { useEffect, useState }
from "react";

type Theme = "dark" | "light";

function getInitialTheme():
Theme {
    return localStorage.getItem("theme") === "light" ? "light" : "dark";
}

export default function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>(getInitialTheme);


useEffect(() => {
    document.body.classList.toggle("light", theme === "light");
    localStorage.setItem("theme",theme);

    const isLight = theme === "light";
    document.body.style.background = isLight ? "linear-gradient(160deg, #dbeafe 0%, #eff6ff 50%, #f8fafc 100%)" : "";
    document.body.style.color = isLight ? "#0f172a" : "";

    const card = document.querySelector<HTMLElement>(".container");
    if (card) {
     card.style.background = isLight ? "rgba(255, 255, 255, 0.72)" : "";
     card.style.borderColor = isLight ? "rgba(15, 23, 42, 0.12)" : "";
}

   }, [theme]);

function handleToggle()  {
    setTheme((current) => (current === "dark" ? "light" : "dark"));

}

return (
    <button type = "button" 
    className = "theme-toggle"
    onClick = {handleToggle}
    aria-label = {`Theme: ${ theme === "dark" ? "light" : "dark"} mode`}
     style={{
         position: "fixed",
         top: "16px",
         left: "16px",
         zIndex: 10,
         width: "auto",
         margin: 0,
         padding: "8px 14px",
         fontSize: "14px",
         borderRadius: "999px",
         background: theme === "light" ? "rgba(255, 255, 255, 0.8)" : "rgba(11, 19, 43, 0.55)",
         color: theme === "light" ? "#0f172a" : "#f8fafc",
         border: theme === "light" ? "1px solid rgba(15, 23, 42, 0.15)" : "1px solid rgba(255, 255, 255, 0.22)",
         backdropFilter: "blur(8px)",
     }}    
    >
        {theme === "dark" ? "LIGHT" : "DARK" }
    </button>    );
}

