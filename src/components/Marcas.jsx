import "./style.css";

function Marcas() {
    return (
        <section className="marcas" id="marcas">
            <div className="marcas-cabecalho">
                <p className="titulo-secao">NOSSAS MARCAS</p>

                <h2>Marcas que fazem parte do seu setup</h2>

                <p>
                    Trabalhamos com marcas reconhecidas no mercado
                    para oferecer diferentes opções de tecnologia.
                </p>
            </div>

            <div className="marcas-lista">
                <div className="marca-card">
                    <h3>Logitech</h3>
                    <p>
                        Periféricos para deixar seu espaço mais
                        confortável e funcional.
                    </p>
                </div>

                <div className="marca-card">
                    <h3>HyperX</h3>
                    <p>
                        Produtos desenvolvidos para quem busca
                        desempenho e qualidade.
                    </p>
                </div>

                <div className="marca-card">
                    <h3>Razer</h3>
                    <p>
                        Tecnologia voltada para jogadores e setups
                        modernos.
                    </p>
                </div>

                <div className="marca-card">
                    <h3>Corsair</h3>
                    <p>
                        Componentes e acessórios para computadores
                        e ambientes de alto desempenho.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Marcas;