import Tema from '../models/Tema';

const STORAGE_KEY = 'blog-pessoal-temas';

const temasIniciais: Tema[] = [
  { id: 1, descricao: 'React' },
  { id: 2, descricao: 'Java' },
  { id: 3, descricao: 'Spring Boot' },
];

function lerTemas(): Tema[] {
  const temasSalvos = localStorage.getItem(STORAGE_KEY);

  if (!temasSalvos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(temasIniciais));
    return temasIniciais;
  }

  return JSON.parse(temasSalvos) as Tema[];
}

function salvarTemas(temas: Tema[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(temas));
}

export async function listarTemas(): Promise<Tema[]> {
  return lerTemas();
}

export async function buscarTemaPorId(id: number): Promise<Tema | undefined> {
  return lerTemas().find((tema) => tema.id === id);
}

export async function cadastrarTema(descricao: string): Promise<Tema> {
  const temas = lerTemas();
  const novoTema = {
    id: temas.length > 0 ? Math.max(...temas.map((tema) => tema.id)) + 1 : 1,
    descricao,
  };

  salvarTemas([...temas, novoTema]);
  return novoTema;
}

export async function atualizarTema(temaAtualizado: Tema): Promise<Tema> {
  const temas = lerTemas().map((tema) =>
    tema.id === temaAtualizado.id ? temaAtualizado : tema,
  );

  salvarTemas(temas);
  return temaAtualizado;
}

export async function deletarTema(id: number): Promise<void> {
  salvarTemas(lerTemas().filter((tema) => tema.id !== id));
}
