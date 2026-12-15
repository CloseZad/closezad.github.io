import React, { useState, useRef } from "react";
import heartImage from "../images/heart.webp";

export default function SecretView({ onBack }) {
  const [showVideo, setShowVideo] = useState(false);
  const word1Ref = useRef(null);
  const word2Ref = useRef(null);
  const word3Ref = useRef(null);

  const handleSubmit = () => {
    const word1 = (word1Ref.current?.value || "").trim().toLowerCase();
    const word2 = (word2Ref.current?.value || "").trim().toLowerCase();
    const word3 = (word3Ref.current?.value || "").trim().toLowerCase();
    const answer = `${word1}.${word2}.${word3}`;

    if (answer === "kennels.fees.upholds") {
      setShowVideo(true);
    } else {
      alert("Not quite right. Try again!");
      if (word1Ref.current) word1Ref.current.value = "";
      if (word2Ref.current) word2Ref.current.value = "";
      if (word3Ref.current) word3Ref.current.value = "";
    }
  };

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: "20px",
          left: "20px",
          zIndex: 1001,
          background: "rgba(0,0,0,0.8)",
          padding: "10px 20px",
          borderRadius: "8px",
        }}
      >
        <button
          type="button"
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            color: "white",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          ← Back to Portfolio
        </button>
      </div>
      <div
        className="secret-content"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          textAlign: "center",
          padding: "20px",
          color: "white",
        }}
      >
        <div style={{ marginBottom: "30px" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "10px" }}>
            {"///what3words"}
          </h2>
          <p style={{ fontSize: "1rem", marginBottom: "20px", opacity: 0.8 }}>
            the bench we sat in in this picture
          </p>
          <img
            src={heartImage}
            alt="Heart"
            loading="lazy"
            decoding="async"
            style={{
              maxWidth: "400px",
              maxHeight: "300px",
              borderRadius: "8px",
              marginBottom: "20px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
            }}
          />

          {!showVideo ? (
            <>
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <input
                  ref={word1Ref}
                  type="text"
                  id="word1"
                  placeholder="word1"
                  style={{
                    padding: "8px 12px",
                    borderRadius: "4px",
                    border: "1px solid rgba(255,255,255,0.3)",
                    background: "rgba(255,255,255,0.1)",
                    color: "white",
                    fontSize: "14px",
                    width: "100px",
                    textAlign: "center",
                  }}
                />
                <span
                  style={{
                    color: "white",
                    fontSize: "18px",
                    fontWeight: "bold",
                  }}
                >
                  .
                </span>
                <input
                  ref={word2Ref}
                  type="text"
                  id="word2"
                  placeholder="word2"
                  style={{
                    padding: "8px 12px",
                    borderRadius: "4px",
                    border: "1px solid rgba(255,255,255,0.3)",
                    background: "rgba(255,255,255,0.1)",
                    color: "white",
                    fontSize: "14px",
                    width: "100px",
                    textAlign: "center",
                  }}
                />
                <span
                  style={{
                    color: "white",
                    fontSize: "18px",
                    fontWeight: "bold",
                  }}
                >
                  .
                </span>
                <input
                  ref={word3Ref}
                  type="text"
                  id="word3"
                  placeholder="word3"
                  style={{
                    padding: "8px 12px",
                    borderRadius: "4px",
                    border: "1px solid rgba(255,255,255,0.3)",
                    background: "rgba(255,255,255,0.1)",
                    color: "white",
                    fontSize: "14px",
                    width: "100px",
                    textAlign: "center",
                  }}
                />
              </div>
              <button
                type="button"
                onClick={handleSubmit}
                style={{
                  background: "rgba(0,255,0,0.2)",
                  border: "1px solid rgba(0,255,0,0.5)",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "14px",
                  padding: "8px 16px",
                  borderRadius: "4px",
                  marginTop: "15px",
                }}
              >
                Submit Answer
              </button>
            </>
          ) : (
            <div style={{ marginTop: "20px" }} />
          )}
        </div>
      </div>
    </>
  );
}
