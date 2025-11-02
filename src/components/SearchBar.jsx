import React from "react";
import { Search } from "lucide-react";

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div style={{ position: "relative" }}>
      <Search
        style={{
          position: "absolute",
          left: "12px",
          top: "50%",
          transform: "translateY(-50%)",
          color: "#9ca3af",
        }}
        size={20}
      />
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="이름 또는 전화번호 검색..."
        style={{
          width: "100%",
          paddingLeft: "40px",
          paddingRight: "16px",
          paddingTop: "8px",
          paddingBottom: "8px",
          border: "1px solid #d1d5db",
          borderRadius: "8px",
          fontSize: "16px",
          outline: "none",
        }}
        onFocus={(e) => {
          e.target.style.border = "2px solid #2563eb";
          e.target.style.paddingLeft = "39px";
          e.target.style.paddingTop = "7px";
          e.target.style.paddingBottom = "7px";
        }}
        onBlur={(e) => {
          e.target.style.border = "1px solid #d1d5db";
          e.target.style.paddingLeft = "40px";
          e.target.style.paddingTop = "8px";
          e.target.style.paddingBottom = "8px";
        }}
      />
    </div>
  );
};

export default SearchBar;
