import { get, del } from "../servicos/api";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function PaginaAppointmentLista() {
    const [dados, setDados] = useState([]);

    const listar = async () => {
        try {
            const resposta = await get('appointments');
            setDados(resposta);
        } catch (error) {
            alert("Erro ao listar agendamentos: " + error);
        }
    };

    const excluir = async (id) => {
        if (!window.confirm('Deseja excluir este agendamento?')) {
            return;
        }
        try {
            await del('appointments/' + id);
            alert('Agendamento excluído com sucesso.');
            listar();
        } catch (error) {
            alert("Erro ao excluir: " + error);
        }
    };

    const formatarData = (dataStr) => {
        if (!dataStr) return '-';
        const d = new Date(dataStr);
        return d.toLocaleString('pt-BR');
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => { listar(); }, []);

    return (
        <div className="container my-5">
            <div className="card shadow-sm border-0">
                <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                    <h4 className="mb-0 text-success">
                        <i className="bi bi-calendar-check me-2" />
                        Agendamentos
                    </h4>
                    <Link to="/appointment" className="btn btn-success">
                        <i className="bi bi-plus-circle me-2" />
                        Novo Agendamento
                    </Link>
                </div>
                <div className="card-body p-0">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="ps-4">ID</th>
                                <th>Cliente</th>
                                <th>Serviço</th>
                                <th>Início</th>
                                <th>Fim</th>
                                <th>Tempo Real (min)</th>
                                <th>Valor Cobrado (R$)</th>
                                <th className="text-center">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dados.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="text-center text-muted py-4">
                                        Nenhum agendamento cadastrado.
                                    </td>
                                </tr>
                            )}
                            {dados.map((d) => (
                                <tr key={d.id}>
                                    <td className="ps-4">{d.id}</td>
                                    <td>{d.cliente_nome}</td>
                                    <td>
                                        <span className="badge bg-primary">
                                            {d.Service ? d.Service.nome : '-'}
                                        </span>
                                    </td>
                                    <td>{formatarData(d.data_inicio)}</td>
                                    <td>{formatarData(d.data_fim)}</td>
                                    <td>
                                        <code>{d.tempo_real ? d.tempo_real.toFixed(1) : '-'} min</code>
                                    </td>
                                    <td>
                                        <strong>R$ {d.valor_cobrado ? Number(d.valor_cobrado).toFixed(2) : '-'}</strong>
                                    </td>
                                    <td className="text-center">
                                        <div className="btn-group">
                                            <Link
                                                to={'/appointment/' + d.id}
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

export default PaginaAppointmentLista;
