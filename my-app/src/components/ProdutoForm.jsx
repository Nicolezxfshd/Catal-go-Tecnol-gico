import { useState } from "react";

export default function ProdutoForm({ onAdd }) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");
  const [imagem, setImagem] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!nome || !preco || !descricao) return;

    onAdd({
      id: Date.now(),
      nome,
      preco: parseFloat(preco),
      descricao,
      imagem,
    });

    setNome("");
    setPreco("");
    setDescricao("");
    setImagem("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nome do produto"
        value={nome}
        onChange={e => setNome(e.target.value)}
      />
      <input
        type="number"
        placeholder="Preço"
        value={preco}
        onChange={e => setPreco(e.target.value)}
      />
      <input
        type="text"
        placeholder="Descrição"
        value={descricao}
        onChange={e => setDescricao(e.target.value)}
      />
      <input
        type="text"
        placeholder="URL da imagem (opcional)"
        value={imagem}
        onChange={e => setImagem(e.target.value)}
      />
      <button type="submit">Adicionar Produto</button>
    </form>
  );
}
