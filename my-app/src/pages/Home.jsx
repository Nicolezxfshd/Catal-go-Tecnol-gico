import { useState, useEffect } from "react";
import ProdutoCard from "../components/ProdutoCard";
import ProdutoForm from "../components/ProdutoForm";

export default function Home() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProdutos([
        { id: 1, nome: "Notebook Gamer", preco: 4500, descricao: "16GB RAM, i7, SSD 512GB", imagem: "https://media.istockphoto.com/id/1394988455/pt/foto/laptop-with-a-blank-screen-on-a-white-background.jpg?s=1024x1024&w=is&k=20&c=iJg2MBrZ2vUf2FpY-PDGKO6GNH08wqNKIRYn6B_hsA0=" },
        { id: 2, nome: "Smartphone 5G", preco: 3200, descricao: "Tela 6.5\", 128GB", imagem: "https://media.istockphoto.com/id/1449090516/pt/foto/mobile-phones-premium-png-digital-devices-for-mockup.jpg?s=1024x1024&w=is&k=20&c=7RkQyONpgcj5rfeZNn_4Ztam-bbSVz_aQgarircTndg=" },
        { id: 3, nome: "Monitor 4K", preco: 1800, descricao: "27 polegadas, 4K UHD", imagem: "https://media.istockphoto.com/id/2158183657/pt/foto/computer-on-desk-with-education-platform-on-screen.jpg?s=1024x1024&w=is&k=20&c=TwU8wquGmiPrn5wA68ztotIoyco3-hhVgWsM8MXaXyg=" },
        { id: 4, nome: "Headset Bluetooth", preco: 600, descricao: "Cancelamento de ruído", imagem: "https://media.istockphoto.com/id/1199687514/pt/foto/blue-modern-wireless-earphones-on-white-background.jpg?s=1024x1024&w=is&k=20&c=p44TK5sNjY4S4c2Do3a0g0KX5yWvvhRr8j468z622gg=" },
        { id: 5, nome: "Teclado Mecânico RGB", preco: 200, descricao: "Teclado Gamer", imagem: "https://media.istockphoto.com/id/987213094/pt/foto/close-up-rgb-led-colorful-backlight-mechanical-gaming-keyboard.jpg?s=1024x1024&w=is&k=20&c=l-N_D3_xjRWWXgU_oywzBJVt2EmkFnwxhQ1Z0E6C4Xo=" },
      ]);
      setCarregando(false);
    }, 3000); // carregamento 3 segundos

    return () => clearTimeout(timer);
  }, []);

  function handleAdd(produto) {
    setProdutos(prev => [produto, ...prev]);
  }

  return (
    <div>
      <h1>Catálogo Tecnológico</h1>
      <ProdutoForm onAdd={handleAdd} />

      {carregando ? (
        <div className="loading">Carregando...</div>
      ) : (
        <div className="cards-container">
          {produtos.map(p => (
            <ProdutoCard
              key={p.id}
              nome={p.nome}
              preco={p.preco}
              descricao={p.descricao}
              imagem={p.imagem}
            />
          ))}
        </div>
      )}
    </div>
  );
}
