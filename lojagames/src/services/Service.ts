import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000", // backend NestJS
});

// GET - Buscar todos
export async function listar(url: string, setDados: Function) {
  const resposta = await api.get(url);
  setDados(resposta.data);
}

// GET - Buscar por ID
export async function listarPorId(url: string, setDados: Function) {
  const resposta = await api.get(url);
  setDados(resposta.data);
}

// POST - Cadastrar
export async function cadastrar(url: string, dados: any, navigate: Function) {
  try {
    await api.post(url, dados);
    // Redireciona corretamente para a listagem no FRONTEND
    if (url.includes("categorias")) {
      navigate("/categorias");
    } else if (url.includes("jogos")) {
      navigate("/jogos");
    }
  } catch (error) {
    console.error("Erro ao cadastrar:", error);
  }
}

// PUT - Atualizar
export async function atualizar(url: string, dados: any, navigate: Function) {
  try {
    await api.put(url, dados);
    // Redireciona corretamente para a listagem no FRONTEND
    if (url.includes("categorias")) {
      navigate("/categorias");
    } else if (url.includes("jogos")) {
      navigate("/jogos");
    }
  } catch (error) {
    console.error("Erro ao atualizar:", error);
  }
}

// DELETE - Excluir
export async function deletar(url: string) {
  await api.delete(url);
}

// Buscar um recurso pelo ID
export async function buscar<T>(
  url: string,
  setDado: (dado: T) => void
): Promise<void> {
  try {
    const resposta = await api.get<T>(url);
    setDado(resposta.data);
  } catch (erro) {
    console.error("Erro ao buscar:", erro);
  }
}

export default api;
