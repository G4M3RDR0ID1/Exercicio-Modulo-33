import React, { Suspense, lazy } from "react";

// Importação dos micros
const Menu = lazy(() => import("menu/Menu"));
const Order = lazy(() => import("order/Order"));

const App = () => {
  return (
    <div className="app-container">

      <h1>Restaurante – Micro Frontends</h1>

      <div className="micro-layout">
        {/* Mostra mensagem enquanto o menu carrega */}
        <div className="micro-box">
          <Suspense fallback={<p>Carregando menu...</p>}>
            <Menu />
          </Suspense>
        </div>
        {/* Mostra mensagem enquanto o pedido carrega */}
        <div className="micro-box">
          <Suspense fallback={<p>Carregando pedido...</p>}>
            <Order />
          </Suspense>
        </div>
        {/* Menu e Order conversam por evento global */}
      </div>

    </div>
  );
};

export default App;
