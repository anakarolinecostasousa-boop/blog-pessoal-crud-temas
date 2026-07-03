import { Save } from 'lucide-react';
import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Tema from '../../../models/Tema';
import {
  atualizarTema,
  buscarTemaPorId,
  cadastrarTema,
} from '../../../services/TemaService';

function FormularioTema() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [tema, setTema] = useState<Tema>({ id: 0, descricao: '' });
  const [erro, setErro] = useState('');
  const editando = Boolean(id);

  useEffect(() => {
    async function carregarTema() {
      if (!id) return;

      const temaEncontrado = await buscarTemaPorId(Number(id));

      if (!temaEncontrado) {
        navigate('/temas');
        return;
      }

      setTema(temaEncontrado);
    }

    carregarTema();
  }, [id, navigate]);

  function atualizarEstado(evento: ChangeEvent<HTMLInputElement>) {
    setTema({ ...tema, descricao: evento.target.value });
    setErro('');
  }

  async function salvarTema(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (tema.descricao.trim().length < 3) {
      setErro('Informe uma descricao com pelo menos 3 caracteres.');
      return;
    }

    if (editando) {
      await atualizarTema({ ...tema, descricao: tema.descricao.trim() });
    } else {
      await cadastrarTema(tema.descricao.trim());
    }

    navigate('/temas');
  }

  return (
    <section className="form-page">
      <form className="tema-form" onSubmit={salvarTema}>
        <p className="eyebrow">Temas</p>
        <h1>{editando ? 'Editar tema' : 'Cadastrar tema'}</h1>

        <label htmlFor="descricao">Descricao do tema</label>
        <input
          id="descricao"
          name="descricao"
          type="text"
          value={tema.descricao}
          onChange={atualizarEstado}
          placeholder="Digite a descricao do tema"
          autoComplete="off"
        />

        {erro && <p className="error-message">{erro}</p>}

        <div className="form-actions">
          <Link className="button button-neutral" to="/temas">
            Cancelar
          </Link>
          <button className="button button-save" type="submit">
            <Save size={18} aria-hidden="true" />
            Salvar
          </button>
        </div>
      </form>
    </section>
  );
}

export default FormularioTema;
