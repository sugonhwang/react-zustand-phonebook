import React, { useState } from "react";
import { X, Check } from "lucide-react";

const ContactForm = ({ contact, onClose, onSave }) => {
  const [name, setName] = useState(contact?.name || "");
  const [phone, setPhone] = useState(contact?.phone || "");
  const [photo, setPhoto] = useState(contact?.photo || "");

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (name.trim() && phone.trim()) {
      onSave({ name, phone, photo });
      setName("");
      setPhone("");
      setPhoto("");
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
        padding: "16px",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "16px",
          width: "100%",
          maxWidth: "448px",
          padding: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
          }}
        >
          <h2
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: "#1f2937",
            }}
          >
            {contact ? "연락처 수정" : "연락처 추가"}
          </h2>
          <button
            onClick={onClose}
            style={{
              padding: "8px",
              backgroundColor: "transparent",
              border: "none",
              borderRadius: "9999px",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#f3f4f6")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
          >
            <X size={24} color="#4b5563" />
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* 사진 업로드 */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
            }}
          >
            {photo ? (
              <img
                src={photo}
                alt="프로필"
                style={{
                  width: "96px",
                  height: "96px",
                  borderRadius: "9999px",
                  objectFit: "cover",
                }}
              />
            ) : (
              <div
                style={{
                  width: "96px",
                  height: "96px",
                  borderRadius: "9999px",
                  backgroundColor: "#e5e7eb",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    color: "#9ca3af",
                    fontSize: "48px",
                  }}
                >
                  {name.charAt(0) || "?"}
                </span>
              </div>
            )}
            <label
              style={{
                cursor: "pointer",
                backgroundColor: "#dbeafe",
                color: "#2563eb",
                padding: "8px 16px",
                borderRadius: "8px",
                fontSize: "14px",
                fontWeight: "500",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#bfdbfe")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#dbeafe")}
            >
              사진 선택
              <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: "none" }} />
            </label>
          </div>

          {/* 이름 입력 */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: "14px",
                fontWeight: "500",
                color: "#374151",
                marginBottom: "8px",
              }}
            >
              이름 *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="이름을 입력하세요"
              style={{
                width: "100%",
                padding: "8px 16px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                fontSize: "16px",
                outline: "none",
              }}
              onFocus={(e) => {
                e.target.style.border = "2px solid #2563eb";
                e.target.style.padding = "7px 15px";
              }}
              onBlur={(e) => {
                e.target.style.border = "1px solid #d1d5db";
                e.target.style.padding = "8px 16px";
              }}
            />
          </div>

          {/* 전화번호 입력 */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: "14px",
                fontWeight: "500",
                color: "#374151",
                marginBottom: "8px",
              }}
            >
              전화번호 *
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="010-1234-5678"
              style={{
                width: "100%",
                padding: "8px 16px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                fontSize: "16px",
                outline: "none",
              }}
              onFocus={(e) => {
                e.target.style.border = "2px solid #2563eb";
                e.target.style.padding = "7px 15px";
              }}
              onBlur={(e) => {
                e.target.style.border = "1px solid #d1d5db";
                e.target.style.padding = "8px 16px";
              }}
            />
          </div>

          {/* 버튼 */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              paddingTop: "16px",
            }}
          >
            <button
              onClick={onClose}
              style={{
                flex: 1,
                padding: "12px 16px",
                border: "1px solid #d1d5db",
                color: "#374151",
                borderRadius: "8px",
                fontWeight: "500",
                cursor: "pointer",
                backgroundColor: "white",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#f9fafb")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "white")}
            >
              취소
            </button>
            <button
              onClick={handleSubmit}
              style={{
                flex: 1,
                padding: "12px 16px",
                backgroundColor: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontWeight: "500",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#1d4ed8")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#2563eb")}
            >
              <Check size={20} />
              {contact ? "수정" : "추가"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
