import { PlusCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Tema from '../../../models/Tema';
import { listarTemas } from '../../../services/TemaService';
import CardTema from '../cardtema/CardTema';

function ListaTemas() {
  const [temas, setTemas] = useState<Tema[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function buscarTemas() {
      setCarregando(true);
      setTemas(await listarTemas());
      setCarregando(false);
    }

    buscarTemas();
  }, []);

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <p className="eyebrow">Temas</p>
          <h1>Lista de temas</h1>
        </div>
        <Link className="primary-action compact" to="/cadastrartema">
          <PlusCircle size={18} aria-hidden="true" />
          Novo tema
        </Link>
      </div>

      {carregando && <p className="status-message">Carregando temas...</p>}

      {!carregando && temas.length === 0 && (
        <div className="empty-state">
          <h2>Nenhum tema cadastrado</h2>
          <p>Cadastre o primeiro tema para comecar a organizar as postagens.</p>
        </div>
      )}

      <div className="tema-grid">
        {temas.map((tema) => (
          <CardTema key={tema.id} tema={tema} />
        ))}
      </div>
    </section>
  );
}

export default ListaTemas;
