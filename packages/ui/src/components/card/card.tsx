import React from "react";

interface CardProps {
  children: React.ReactNode;
  title?: string;
}

const Card = ({ children, title }: CardProps) => {
  return (
    <div
      style={{
        backgroundColor: "#333",
        color: "#eee",
        borderRadius: "8px",
        padding: "16px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        fontFamily: "sans-serif",
      }}
    >
      {title && (
        <h2
          style={{
            margin: "0 0 12px 0",
            fontSize: "18px",
            fontWeight: 600,
            color: "#bada55",
          }}
        >
          {title}
        </h2>
      )}
      <div>{children}</div>
    </div>
  );
};

export { Card };
