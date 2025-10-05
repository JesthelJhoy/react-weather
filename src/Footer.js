import React from "react";

function Footer() {
  const footerStyle = {
    textAlign: "center",
    padding: "20px",
    fontSize: "14px",
    color: "#555",
  };

  return (
    <footer style={footerStyle}>
      <p>
        This website is coded by Jesthel J. and is open-sourced on{" "}
        <a href="https://github.com/JesthelJhoy/react-weather" target="blank">
          GitHub
        </a>
        , hosted by{" "}
        <a href="https://unique-tulumba-fa8a02.netlify.app/" target="blank">
          Netlify
        </a>
        .
      </p>
    </footer>
  );
}

export default Footer;
