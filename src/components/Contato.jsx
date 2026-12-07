import "./style.css";

function Contato() {

    function enviarFormulario(event) {
        event.preventDefault();

        alert("Sua mensagem será analisada e respondida o mais rápido possível. Obrigada pelo contato!");
    }

    return (
        <section className="contato" id="contato">
            <div className="contato-texto">
                <p className="titulo-secao">FALE CONOSCO</p>

                <h2>Entre em contato com a Neckeleo Tecnologias</h2>

                <p>
                    Ficou com alguma dúvida ou quer saber mais
                    sobre produtos pensados para acompanhar Flamengo e Santos
                    com qualidade e conforto? Fale com nossa equipe.
                </p>

                <div className="contato-informacoes">
                    <p><strong>E-mail:</strong> frameworks@neckeleo.com.br</p>
                    <p><strong>Telefone:</strong> (11) 98765-4321</p>
                    <p><strong>Atendimento:</strong> Das 6h da manhã às 19h</p>
                </div>
            </div>

            <form className="formulario" onSubmit={enviarFormulario}>
                <label>Nome</label>
                <input
                    type="text"
                    placeholder="Digite seu nome"
                    required
                />

                <label>E-mail</label>
                <input
                    type="email"
                    placeholder="Digite seu e-mail"
                    required
                />

                <label>Mensagem</label>
                <textarea
                    placeholder="Digite sua mensagem"
                    required
                ></textarea>

                <button type="submit">Enviar mensagem</button>
            </form>
        </section>
    );
}

export default Contato;