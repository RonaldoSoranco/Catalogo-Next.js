import {useState, useEffect} from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Img from '@/components/img';
import styles from '@/styles/Detalhes.module.css';

export default function ProdutoDetalhe() {
    const [produto, setProduto] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const router = useRouter();
    const { id } = router.query;
 
    useEffect(() => {
    if (!id) return;
    setCarregando(true);
    try {
      fetch(`https://fakestoreapi.com/products/${id}`, {
      })
        .then((response) => response.json())
        .then((data) => {
          setProduto(data);
          setCarregando(false);
        })
        .catch(() => setCarregando(false));
    } catch (error) {
      console.log(error);
      setCarregando(false);
    }
  }, [id]);

  if(carregando) {
    return <h2>Carregando</h2>
  }

  return (
    <div>
      <Header />

      <div className={styles.detalhes}>
        <Link href="/">Voltar ao Catalogo</Link>

        <Img src={produto.image} alt={produto.title} />
        <h1>{produto.title}</h1>
        <p>{produto.description}</p>
        <h2>R$ {produto.price}</h2>
      </div>

      <Footer />
    </div>
  )

}