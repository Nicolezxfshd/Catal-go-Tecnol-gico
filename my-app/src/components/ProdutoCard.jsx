export default function ProdutoCard({ nome, preco, imagem, descricao }) {
  const precoNumero = typeof preco === "number" ? preco : parseFloat(preco || 0);
  const precoBRL = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(precoNumero);

  return (
    <div className="card">
      {imagem ? (
        <img className="card-img" src={imagem} alt={nome} />
      ) : (
        <div className="card-img placeholder">Sem imagem</div>
      )}
      <div className="card-body">
        <h3>{nome}</h3>
        <p className="price">{precoBRL}</p>
        <p className="desc">{descricao}</p>
      </div>
    </div>
  );
}

