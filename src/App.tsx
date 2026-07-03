import { Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/home/Home';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import ListaTemas from './components/tema/listatemas/ListaTemas';
import FormularioTema from './components/tema/formulariotema/FormularioTema';
import DeletarTema from './components/tema/deletartema/DeletarTema';

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/temas" element={<ListaTemas />} />
          <Route path="/cadastrartema" element={<FormularioTema />} />
          <Route path="/editartema/:id" element={<FormularioTema />} />
          <Route path="/deletartema/:id" element={<DeletarTema />} />
          <Route path="*" element={<Navigate to="/temas" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
