import styles from "@/styles/Home.module.css";
import { useState, useEffect } from "react";
import Card from "@/components";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function Home() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProdutos(data);
        setCarregando(false);
      });
  }, []);

  return (
    <div> 
      <Header />
      
      <header className={styles.header}>
        <h1>Produtos</h1>
        <h2>Confira os Produtos</h2>
      </header>

      {carregando ? (
        <h2 className={styles.carregando}>Carregando...</h2>
      ) : (
        <div className={styles.vitrine}>
          {produtos.map((produto) => (
            <Card key={produto.id}
              id={produto.id}
              nome={produto.title}
              descricao={produto.description}
              imagem={produto.image}
              preco={produto.price}
            />
          ))}
        </div>
      )}

      <Footer />
    </div>
  );
}