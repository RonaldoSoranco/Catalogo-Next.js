import Button from './button';
import Img from './img';
import { useRouter } from 'next/router';


export default function Card({id, nome, descricao, imagem,preco}) {
    
    const router = useRouter();
    
    const irParaDetalhes = () => {
        router.push(`/produto/${id}`);
    };
    
    return (
        <div className='card'>
            <Img src={imagem} alt={nome} />
            <h2>{nome}</h2>
            <p>{descricao}</p>
            <p>Preço: R${preco}</p>
            <Button onClick={irParaDetalhes}>Ver Produto</Button>
        </div>
        
        


    )
    }