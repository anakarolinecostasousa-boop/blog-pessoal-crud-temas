import { Pencil, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Tema from '../../../models/Tema';

interface CardTemaProps {
  tema: Tema;
}

function CardTema({ tema }: CardTemaProps) {
  return (
    <article className="tema-card">
      <div>
        <span className="tema-id">Tema #{tema.id}</span>
        <h2>{tema.descricao}</h2>
      </div>

      <div className="tema-actions">
        <Link className="button button-edit" to={`/editartema/${tema.id}`}>
          <Pencil size={18} aria-hidden="true" />
          Editar
        </Link>
        <Link className="button button-delete" to={`/deletartema/${tema.id}`}>
          <Trash2 size={18} aria-hidden="true" />
          Deletar
        </Link>
      </div>
    </article>
  );
}

export default CardTema;
