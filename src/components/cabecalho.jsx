import "./style.css";
function Cabecalho() {
    return (
        <section className="cabecalho" id="inicio">
            <div className="cabecalho-texto">
                <p className="destaque">TECNOLOGIA PARA A EMOÇÃO DO JOGO</p>

                <h2>Seu setup para viver cada partida com intensidade.</h2>

                <p>
                    Encontre produtos e acessórios pensados para acompanhar Flamengo
                    e Santos com conforto, qualidade sonora e alto desempenho.
                </p>

                <a href="#produtos" className="botao">
                    Conheça nossos produtos
                </a>
            </div>

            <div className="cabecalho-imagem">
                <img
                    src="/src/assets/Banner.png"
                    alt="Produtos de tecnologia"
                />
            </div>
        </section>
    );
}

export default Cabecalho;