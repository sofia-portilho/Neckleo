import "./style.css";

function Header() {
    return (
        <header className="header">
            <div className="logo" aria-label="Neckeleo Tecnologias logo">
                <div className="logo-mark" aria-hidden="true">
                    <span>S</span>
                </div>
                <div className="logo-texto">
                    <h1>Neckeleo</h1>
                    <span>TECNOLOGIAS</span>
                </div>
            </div>

            <nav>
                <a href="#inicio">Início</a>
                <a href="#sobre">Sobre</a>
                <a href="#marcas">Marcas</a>
                <a href="#produtos">Produtos</a>
                <a href="#contato">Contato</a>
            </nav>
        </header>
    );
}

export default Header;