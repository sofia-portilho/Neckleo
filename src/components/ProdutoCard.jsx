
import "./style.css";

function ProdutoCard(props) {
    return (
        <div className="produto-card">
            <img src={props.imagem} alt={props.nome} />

            <div className="produto-info">
                <h3>{props.nome}</h3>

                <p>{props.descricao}</p>

                <p>Marca: {props.marca}</p>

                <p>Estoque: {props.estoque} unidades</p>

                <strong>
                    {Number(props.preco).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    })}
                </strong>

                <button>Ver produto</button>
            </div>
        </div>
    );
}

export default ProdutoCard;

