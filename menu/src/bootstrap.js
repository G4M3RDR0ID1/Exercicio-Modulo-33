import React from 'react';
import { createRoot } from 'react-dom/client';
import Menu from './components/Menu';

// Cria root conforme padrão do React 18
const root = createRoot(document.getElementById("root"));

root.render(<Menu />);
