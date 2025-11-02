import React, { useState } from "react";
import { MoreVertical, Edit2, Trash2 } from "lucide-react";

const ContactList = ({ contacts, isEditMode, selectedContacts, onToggleSelect, onEdit, onDelete }) => {
  const [menuOpenId, setMenuOpenId] = useState(null);

  const handleEditClick = (contact) => {
    onEdit(contact);
    setMenuOpenId(null);
  };

  const handleDeleteClick = (id) => {
    onDelete(id);
    setMenuOpenId(null);
  };

  if (!contacts || contacts.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          color: "#9ca3af",
          marginTop: "80px",
        }}
      >
        <p>등록된 연락처가 없습니다</p>
        <p style={{ fontSize: "14px", marginTop: "8px" }}>+ 버튼을 눌러 추가해보세요</p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {contacts.map((contact) => (
        <div
          key={contact.id}
          style={{
            backgroundColor: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
            padding: "12px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            transition: "box-shadow 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 6px -1px rgba(0, 0, 0, 0.1)")}
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
        >
          {isEditMode && <input type="checkbox" checked={selectedContacts.includes(contact.id)} onChange={() => onToggleSelect(contact.id)} style={{ width: "20px", height: "20px", cursor: "pointer" }} />}

          {contact.photo ? (
            <img
              src={contact.photo}
              alt={contact.name}
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "9999px",
                objectFit: "cover",
              }}
            />
          ) : (
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "9999px",
                backgroundColor: "#dbeafe",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#2563eb",
                fontWeight: "bold",
                fontSize: "18px",
              }}
            >
              {contact.name.charAt(0)}
            </div>
          )}

          <div style={{ flex: 1 }}>
            <h3
              style={{
                fontWeight: "600",
                color: "#1f2937",
                marginBottom: "2px",
              }}
            >
              {contact.name}
            </h3>
            <p
              style={{
                fontSize: "14px",
                color: "#4b5563",
              }}
            >
              {contact.phone}
            </p>
          </div>

          {!isEditMode && (
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setMenuOpenId(menuOpenId === contact.id ? null : contact.id)}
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
                <MoreVertical size={20} color="#4b5563" />
              </button>

              {menuOpenId === contact.id && (
                <div
                  style={{
                    position: "absolute",
                    right: 0,
                    marginTop: "4px",
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                    zIndex: 10,
                    minWidth: "120px",
                  }}
                >
                  <button
                    onClick={() => handleEditClick(contact)}
                    style={{
                      width: "100%",
                      padding: "8px 16px",
                      textAlign: "left",
                      backgroundColor: "transparent",
                      border: "none",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "14px",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => (e.target.style.backgroundColor = "#f9fafb")}
                    onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
                  >
                    <Edit2 size={16} />
                    수정
                  </button>
                  <button
                    onClick={() => handleDeleteClick(contact.id)}
                    style={{
                      width: "100%",
                      padding: "8px 16px",
                      textAlign: "left",
                      backgroundColor: "transparent",
                      border: "none",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "14px",
                      color: "#dc2626",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => (e.target.style.backgroundColor = "#f9fafb")}
                    onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
                  >
                    <Trash2 size={16} />
                    삭제
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ContactList;
