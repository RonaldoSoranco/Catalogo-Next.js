import Link from 'next/link';

export default function Header() {
  return (
    <header className="cabecalho">
      <Link href="/">Home</Link>
      <Link href="/cadastro">Cadastrar Produto</Link>
    </header>
  );
}
