import { get, del } from "../servicos/api";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function PaginaServiceLista() {
    const [dados, setDados] = useState([]);

    const listar = async () => {
        try {
            const resposta = await get('services');
            setDados(resposta);
        } catch (error) {
            alert("Erro ao listar serviços: " + error);
        }
    };

    const excluir = async (id) => {
        if (!window.confirm('Deseja excluir este serviço?')) {
            return;
        }
        try {
            await del('services/' + id);
            alert('Serviço excluído com sucesso.');
            listar();
        } catch (error) {
            alert("Erro ao excluir: " + error);
        }
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => { listar(); }, []);

    return (
        <div className="container my-5">
            <div className="card shadow-sm border-0">
                <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                    <h4 className="mb-0 text-primary">
                        <i className="bi bi-card-list me-2" />
                        Serviços Cadastrados
                    </h4>
                    <Link to="/service" className="btn btn-success">
                        <i className="bi bi-plus-circle me-2" />
                        Novo Serviço
                    </Link>
                </div>
                <div className="card-body p-0">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="ps-4">ID</th>
                                <th>Nome</th>
                                <th>Valor (R$)</th>
                                <th>Duração Estimada (min)</th>
                                <th className="text-center">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dados.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="text-center text-muted py-4">
                                        Nenhum serviço cadastrado.
                                    </td>
                                </tr>
                            )}
                            {dados.map((d) => (
                                <tr key={d.id}>
                                    <td className="ps-4">{d.id}</td>
                                    <td>{d.nome}</td>
                                    <td>
                                        <code>R$ {Number(d.valor).toFixed(2)}</code>
                                    </td>
                                    <td>{d.duracao_estimada} min</td>
                                    <td className="text-center">
                                        <div className="btn-group">
                                            <Link
                                                to={'/service/' + d.id}
                                                className="btn btn-sm btn-outline-warning"
                                            >
                                                <i className="bi bi-pencil" /> Editar
                                            </Link>
                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => excluir(d.id)}
                                            >
                                                <i className="bi bi-trash" /> Excluir
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default PaginaServiceLista;
