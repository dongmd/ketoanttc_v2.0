import React from 'react';
import ReactDOM from 'react-dom/client';
// Sửa đường dẫn import App trỏ vào thư mục src
import App from './src/App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);