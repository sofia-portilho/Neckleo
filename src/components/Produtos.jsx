
import { useState, useEffect } from "react";
import ProdutoCard from "./ProdutoCard";
import "./style.css";

function Produtos() {
    const [produtos, setProdutos] = useState([]);
    const [pesquisa, setPesquisa] = useState("");
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        fetch("https://raw.githubusercontent.com/sofia-portilho/neckeleo_tecnologias/main/eletronicos.json")
            .then(resposta => {
                if (!resposta.ok) {
                    throw new Error("Erro ao carregar produtos");
                }

                return resposta.json();
            })
            .then(dados => {
                setProdutos(dados.produtos);
            })
            .catch(erro => {
                console.log(erro);
                setErro("Não foi possível carregar os produtos.");
            })
            .finally(() => {
                setCarregando(false);
            });
    }, []);

    const produtosFiltrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(pesquisa.toLowerCase()) ||
        produto.marca.toLowerCase().includes(pesquisa.toLowerCase())
    );

    return (
        <section className="produtos" id="produtos">
            <div className="produtos-cabecalho">
                <p className="titulo-secao">NOSSOS PRODUTOS</p>

                <h2>Escolha o que combina com sua experiência de jogo</h2>

                <p>
                    Confira soluções pensadas para acompanhar Flamengo x Santos com
                    conforto, áudio e desempenho em cada lance.
                </p>
            </div>

            <div className="produtos-busca">
                <input
                    type="text"
                    placeholder="Pesquisar produto ou marca..."
                    value={pesquisa}
                    onChange={evento => setPesquisa(evento.target.value)}
                />
            </div>

            <div className="produtos-lista">

                {carregando && <p>Carregando produtos...</p>}

                {erro && <p>{erro}</p>}

                {!carregando && !erro && produtosFiltrados.length === 0 && (
                    <p>Nenhum produto encontrado.</p>
                )}

                {!carregando && !erro && produtosFiltrados.map(produto => (
                    <ProdutoCard
                        key={produto.id}
                        nome={produto.nome}
                        descricao={produto.descricao}
                        preco={produto.preco}
                        imagem={`https://raw.githubusercontent.com/sofia-portilho/neckeleo_tecnologias/main/${produto.imagem}`}
                        marca={produto.marca}
                        estoque={produto.estoque}
                    />
                ))}

            </div>
        </section>
    );
}

export default Produtos;
