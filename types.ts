import React from 'react';

export enum Page {
  HOME = 'HOME',
  SERVICES = 'SERVICES',
  ECO_COLD = 'ECO_COLD',
  CYBER_TALES = 'CYBER_TALES'
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ElementType;
}