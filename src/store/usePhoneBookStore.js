import { create } from "zustand";

const usePhoneBookStore = create((set) => ({
  contacts: [],

  // 연락처 추가
  addContact: (contact) =>
    set((state) => ({
      contacts: [...state.contacts, { ...contact, id: Date.now() }],
    })),

  // 연락처 수정
  updateContact: (id, updatedContact) =>
    set((state) => ({
      contacts: state.contacts.map((contact) => (contact.id === id ? { ...contact, ...updatedContact } : contact)),
    })),

  // 연락처 삭제
  deleteContact: (id) =>
    set((state) => ({
      contacts: state.contacts.filter((contact) => contact.id !== id),
    })),

  // 여러 연락처 삭제
  deleteMultipleContacts: (ids) =>
    set((state) => ({
      contacts: state.contacts.filter((contact) => !ids.includes(contact.id)),
    })),
}));

export default usePhoneBookStore;
