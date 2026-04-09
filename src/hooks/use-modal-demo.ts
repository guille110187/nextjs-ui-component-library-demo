"use client";

import { useState } from "react";

export function useModalDemo() {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);
  const toggleModal = () => setIsOpen((currentValue) => !currentValue);

  return {
    closeModal,
    isOpen,
    openModal,
    toggleModal,
  };
}
