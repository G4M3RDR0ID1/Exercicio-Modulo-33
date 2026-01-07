import React from 'react';
import { createRoot } from 'react-dom/client';
import Order from './components/Order';

// Inicialização do React 18
const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(<Order />);
