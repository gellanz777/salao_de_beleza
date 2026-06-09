import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { get, post, put } from "../servicos/api";

function PaginaServiceCadastro() {
    const navegador = useNavigate();
    const { id } = useParams();

    const [nome, setNome] = useState('');
    const [valor, setValor] = useState('');
    const [duracaoEstimada, setDuracaoEstimada] = useState('');

    const voltar = () => {
        navegador('/services');
    };

    const salvar = async () => {
        if (id) {
            await alterar();
        } else {
            await inserir();
        }
    };

    const inserir = async () => {
        const objeto = {
            nome,
            valor: parseFloat(valor),
            duracao_estimada: parseInt(duracaoEstimada)
        };
        try {
            await post('services', objeto);
            alert('Serviço cadastrado com sucesso!');
            voltar();
        } catch (error) {
            alert('Erro ao inserir: ' + error);
        }
    };

    const alterar = async () => {
        const objeto = {
            nome,
            valor: parseFloat(valor),
            duracao_estimada: parseInt(duracaoEstimada)
        };
        try {
            await put('services/' + id, objeto);
            alert('Serviço atualizado com sucesso!');
            voltar();
        } catch (error) {
            alert('Erro ao alterar: ' + error);
        }
    };

    const selecionar = async () => {
        try {
            const resposta = await get('services/' + id);
            setNome(resposta.nome);
            setValor(resposta.valor);
            setDuracaoEstimada(resposta.duracao_estimada);
        } catch (error) {
            alert('Erro ao carregar serviço: ' + error);
        }
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => { if (id) selecionar(); }, []);

    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-lg-6">
                    <div className="card shadow border-0">
                        <div className="card-header bg-primary text-white py-3">
                            <h5 className="mb-0">
                                <i className="bi bi-card-list me-2" />
                                {id ? 'Editar Serviço' : 'Novo Serviço'}
                            </h5>
                        </div>
                        <div className="card-body p-4">
                            <div className="mb-3">
                                <label className="form-label fw-bold">Nome do Serviço</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Ex: Corte de cabelo"
                                    onChange={(e) => setNome(e.target.value)}
                                    value={nome}
                                />
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-bold">Valor (R$)</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        className="form-control"
                                        placeholder="Ex: 50.00"
                                        onChange={(e) => setValor(e.target.value)}
                                        value={valor}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-bold">Duração Estimada (min)</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        placeholder="Ex: 30"
                                        onChange={(e) => setDuracaoEstimada(e.target.value)}
                                        value={duracaoEstimada}
                                    />
                                </div>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between">
                                <button onClick={voltar} className="btn btn-link text-muted">
                                    Voltar para a lista
                                </button>
                                <button onClick={salvar} className="btn btn-primary px-5">
                                    <i className="bi bi-floppy me-2" />
                                    Salvar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PaginaServiceCadastro;
