'use client';

import React from 'react';
import { useConsultationModal } from '@/context/ConsultationContext';

interface ConsultationButtonProps {
  service?: string;
  className?: string;
  children: React.ReactNode;
}

export default function ConsultationButton({
  service = 'General Consultation',
  className = '',
  children,
}: ConsultationButtonProps) {
  const { openModal } = useConsultationModal();

  return (
    <button
      type="button"
      onClick={() => openModal(service)}
      className={className}
    >
      {children}
    </button>
  );
}
