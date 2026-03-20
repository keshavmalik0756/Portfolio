import * as React from "react";

interface ContactEmailTemplateProps {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const ContactEmailTemplate: React.FC<
  Readonly<ContactEmailTemplateProps>
> = ({ name, email, subject, message }) => (
  <div
    style={{
      fontFamily:
        '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      backgroundColor: "#050506",
      padding: "50px 20px",
    }}
  >
    {/* MAIN CONTAINER */}
    <div
      style={{
        maxWidth: "620px",
        margin: "0 auto",
        borderRadius: "24px",
        padding: "2px",
        background:
          "linear-gradient(135deg, rgba(34,211,238,0.4), rgba(59,130,246,0.4), rgba(168,85,247,0.4))",
      }}
    >
      <div
        style={{
          backgroundColor: "#0a0a0b",
          borderRadius: "22px",
          padding: "40px 28px",
          color: "#ffffff",
        }}
      >
        {/* HEADER */}
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <h1
            style={{
              fontSize: "26px",
              fontWeight: "900",
              margin: "0",
              letterSpacing: "-0.02em",
              background:
                "linear-gradient(to right, #22d3ee, #3b82f6, #a855f7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ✉️ New Portfolio Message
          </h1>

          <p
            style={{
              marginTop: "10px",
              fontSize: "14px",
              color: "rgba(255,255,255,0.5)",
            }}
          >
            Someone just contacted you from your portfolio
          </p>
        </div>

        {/* CONTENT CARD */}
        <div
          style={{
            background: "rgba(255,255,255,0.04)",
            borderRadius: "18px",
            padding: "28px",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {/* SENDER */}
          <div style={{ marginBottom: "24px" }}>
            <p style={labelStyle}>Sender</p>
            <p style={valueStyle}>
              {name}
              <span style={{ color: "#22d3ee" }}> ({email})</span>
            </p>
          </div>

          {/* SUBJECT */}
          <div style={{ marginBottom: "24px" }}>
            <p style={labelStyle}>Subject</p>
            <p style={valueStyle}>{subject}</p>
          </div>

          {/* MESSAGE */}
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.08)",
              paddingTop: "20px",
            }}
          >
            <p style={labelStyle}>Message</p>
            <p
              style={{
                fontSize: "15px",
                lineHeight: "1.7",
                color: "#d1d5db",
                margin: "0",
                whiteSpace: "pre-wrap",
              }}
            >
              {message}
            </p>
          </div>
        </div>

        {/* CTA BUTTON */}
        <div style={{ textAlign: "center", marginTop: "36px" }}>
          <a
            href={`mailto:${email}`}
            style={{
              display: "inline-block",
              padding: "14px 30px",
              borderRadius: "12px",
              fontWeight: "700",
              fontSize: "14px",
              textDecoration: "none",
              color: "#000",
              background:
                "linear-gradient(135deg, #22d3ee, #3b82f6, #a855f7)",
              boxShadow:
                "0 10px 30px rgba(59,130,246,0.4)",
            }}
          >
            🚀 Reply Instantly
          </a>
        </div>

        {/* FOOTER */}
        <div
          style={{
            marginTop: "40px",
            paddingTop: "20px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: "12px",
              color: "rgba(255,255,255,0.3)",
              margin: 0,
            }}
          >
            Powered by <strong>Your Portfolio Engine</strong>
          </p>
        </div>
      </div>
    </div>
  </div>
);

/* ================= STYLES ================= */

const labelStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "rgba(255,255,255,0.4)",
  textTransform: "uppercase",
  letterSpacing: "0.12em",
  marginBottom: "6px",
  fontWeight: "600",
};

const valueStyle: React.CSSProperties = {
  fontSize: "17px",
  fontWeight: "500",
  margin: 0,
};
