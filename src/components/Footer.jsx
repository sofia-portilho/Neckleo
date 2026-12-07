import "./style.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-logo">
                <h2>Neckeleo <span>TECNOLOGIAS</span></h2>
                <p>
                    Tecnologia feita para acompanhar cada momento
                    de emoção, incluindo os grandes clássicos do futebol.
                </p>
            </div>

            <div className="footer-links">
                <h3>Navegação</h3>

                <a href="#inicio">Início</a>
                <a href="#sobre">Sobre</a>
                <a href="#marcas">Marcas</a>
                <a href="#produtos">Produtos</a>
                <a href="#contato">Contato</a>
            </div>

            <div className="footer-contato">
                <h3>Contato</h3>

                <p>frameworks@neckeleo.com.br</p>
                <p>(11) 98765-4321</p>
                <p>Atendimento das 6h às 19h</p>
            </div>

            <div className="footer-membros">
                <p>Integrantes: Leonardo Antonio Saucedo Silva | Sofia Portilho Souza | José Augusto Neckel</p>
            </div>

            <div className="footer-final">
                <p>
                    © 2026 Neckeleo Tecnologias. Todos os direitos reservados.
                </p>
            </div>
        </footer>
    );
}

export default Footer;