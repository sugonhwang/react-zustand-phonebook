import React, { useState, useMemo } from "react";
import { Plus, Edit2, Trash2, X } from "lucide-react";
import usePhoneBookStore from "./store/usePhoneBookStore";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const { contacts, addContact, updateContact, deleteContact, deleteMultipleContacts } = usePhoneBookStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedContacts, setSelectedContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // 검색 필터링
  const filteredContacts = useMemo(() => {
    if (!searchTerm.trim()) return contacts;

    const lowerSearchTerm = searchTerm.toLowerCase();
    return contacts.filter((contact) => contact.name.toLowerCase().includes(lowerSearchTerm) || contact.phone.includes(searchTerm));
  }, [contacts, searchTerm]);

  const handleAddContact = (contact) => {
    if (editingContact) {
      updateContact(editingContact.id, contact);
      setEditingContact(null);
    } else {
      addContact(contact);
    }
    setIsModalOpen(false);
  };

  const handleEditClick = (contact) => {
    setEditingContact(contact);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    deleteContact(id);
  };

  const toggleSelectContact = (id) => {
    setSelectedContacts((prev) => (prev.includes(id) ? prev.filter((cId) => cId !== id) : [...prev, id]));
  };

  const handleDeleteSelected = () => {
    deleteMultipleContacts(selectedContacts);
    setSelectedContacts([]);
    setIsEditMode(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div
        style={{
          width: "375px",
          height: "667px",
          backgroundColor: "white",
          borderRadius: "24px",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* 헤더 */}
        <div
          style={{
            backgroundColor: "#2563eb",
            color: "white",
            padding: "16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h1 style={{ fontSize: "20px", fontWeight: "bold" }}>연락처</h1>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span
              style={{
                fontSize: "14px",
                backgroundColor: "#1d4ed8",
                padding: "4px 12px",
                borderRadius: "9999px",
              }}
            >
              {contacts.length}개
            </span>
            {isEditMode ? (
              <button
                onClick={() => {
                  setIsEditMode(false);
                  setSelectedContacts([]);
                }}
                style={{
                  padding: "8px",
                  backgroundColor: "transparent",
                  border: "none",
                  borderRadius: "9999px",
                  cursor: "pointer",
                  color: "white",
                }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = "#1d4ed8")}
                onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
              >
                <X size={20} />
              </button>
            ) : (
              <button
                onClick={() => setIsEditMode(true)}
                style={{
                  padding: "8px",
                  backgroundColor: "transparent",
                  border: "none",
                  borderRadius: "9999px",
                  cursor: "pointer",
                  color: "white",
                }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = "#1d4ed8")}
                onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
              >
                <Edit2 size={20} />
              </button>
            )}
          </div>
        </div>

        {/* 검색바 */}
        <div
          style={{
            padding: "16px",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        </div>

        {/* 연락처 리스트 */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "16px",
          }}
        >
          <ContactList contacts={filteredContacts} isEditMode={isEditMode} selectedContacts={selectedContacts} onToggleSelect={toggleSelectContact} onEdit={handleEditClick} onDelete={handleDeleteClick} />
        </div>

        {/* 하단 버튼 */}
        <div
          style={{
            padding: "16px",
            borderTop: "1px solid #e5e7eb",
          }}
        >
          {isEditMode && selectedContacts.length > 0 ? (
            <button
              onClick={handleDeleteSelected}
              style={{
                width: "100%",
                backgroundColor: "#dc2626",
                color: "white",
                padding: "12px",
                borderRadius: "8px",
                fontWeight: "600",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#b91c1c")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#dc2626")}
            >
              <Trash2 size={20} />
              선택 삭제 ({selectedContacts.length})
            </button>
          ) : (
            <button
              onClick={() => {
                setEditingContact(null);
                setIsModalOpen(true);
              }}
              style={{
                width: "100%",
                backgroundColor: "#2563eb",
                color: "white",
                padding: "12px",
                borderRadius: "8px",
                fontWeight: "600",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#1d4ed8")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#2563eb")}
            >
              <Plus size={24} />
              연락처 추가
            </button>
          )}
        </div>
      </div>

      {/* 모달 */}
      {isModalOpen && (
        <ContactForm
          contact={editingContact}
          onClose={() => {
            setIsModalOpen(false);
            setEditingContact(null);
          }}
          onSave={handleAddContact}
        />
      )}
    </div>
  );
}

export default App;
