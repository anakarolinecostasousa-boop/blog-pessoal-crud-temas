import { AlertTriangle, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Tema from '../../../models/Tema';
import { buscarTemaPorId, deletarTema } from '../../../services/TemaService';

function DeletarTema() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [tema, setTema] = useState<Tema | null>(null);

  useEffect(() => {
    async function carregarTema() {
      const temaEncontrado = await buscarTemaPorId(Number(id));

      if (!temaEncontrado) {
        navigate('/temas');
        return;
      }

      setTema(temaEncontrado);
    }

    carregarTema();
  }, [id, navigate]);

  async function confirmarExclusao() {
    if (!tema) return;

    await deletarTema(tema.id);
    navigate('/temas');
  }

  if (!tema) {
    return <p className="status-message">Carregando tema...</p>;
  }

  return (
    <section className="delete-page">
      <div className="delete-panel">
        <AlertTriangle size={42} aria-hidden="true" />
        <p className="eyebrow">Confirmar exclusao</p>
        <h1>Deletar tema</h1>
        <p>
          Voce tem certeza que deseja apagar o tema{' '}
          <strong>{tema.descricao}</strong>?
        </p>

        <div className="form-actions centered">
          <Link className="button button-neutral" to="/temas">
            Nao
          </Link>
          <button
            className="button button-delete"
            type="button"
            onClick={confirmarExclusao}
          >
            <Trash2 size={18} aria-hidden="true" />
            Sim
          </button>
        </div>
      </div>
    </section>
  );
}

export default DeletarTema;
