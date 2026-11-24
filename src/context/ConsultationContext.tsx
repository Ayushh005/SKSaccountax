'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ConsultationContextType {
  isOpen: boolean;
  selectedService: string;
  openModal: (service?: string) => void;
  closeModal: () => void;
}

const ConsultationContext = createContext<ConsultationContextType | undefined>(undefined);

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('General Consultation');

  const openModal = (service?: string) => {
    if (service) {
      setSelectedService(service);
    } else {
      setSelectedService('General Consultation');
    }
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <ConsultationContext.Provider value={{ isOpen, selectedService, openModal, closeModal }}>
      {children}
    </ConsultationContext.Provider>
  );
}

export function useConsultationModal() {
  const context = useContext(ConsultationContext);
  if (!context) {
    throw new Error('useConsultationModal must be used within a ConsultationProvider');
  }
  return context;
}
