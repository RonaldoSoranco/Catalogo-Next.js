import { useState } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Input from '@/components/input';
import Button from '@/components/button';
import styles from '@/styles/Cadastro.module.css';

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [descricao, setDescricao] = useState('');

  const novoProduto = (e) => {
    e.preventDefault();
    const produto = { nome, preco, descricao };
    console.log(produto);
    setNome('');
    setPreco('');
    setDescricao('');
  };

  return (
    <div>
      <Header />

      <div className={styles.cadastro}>
        <h1 className={styles.titulo}>
          Cadastrar Produto
        </h1>

        <form onSubmit={novoProduto}>
          <Input
            rotulo="Nome"
            tipo="text"
            valor={nome}
            aoMudar={(e) => setNome(e.target.value)}
            dica="Digite o nome do produto"
          />

          <Input
            rotulo="Preço"
            tipo="number"
            valor={preco}
            aoMudar={(e) => setPreco(e.target.value)}
            dica="Digite o preço"
          />

          <Input
            rotulo="Descrição"
            tipo="text"
            valor={descricao}
            aoMudar={(e) => setDescricao(e.target.value)}
            dica="Digite a descrição"
          />

          <Button type="submit">Salvar Produto</Button>
        </form>
      </div>

      <Footer />
    </div>
  );
}
