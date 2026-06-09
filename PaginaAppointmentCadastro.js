import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { get, post, put } from "../servicos/api";

function PaginaAppointmentCadastro() {
    const navegador = useNavigate();
    const { id } = useParams();

    const [clienteNome, setClienteNome] = useState('');
    const [dataInicio, setDataInicio] = useState('');
    const [dataFim, setDataFim] = useState('');
    const [serviceId, setServiceId] = useState('');
    const [services, setServices] = useState([]);
    const [tempoReal, setTempoReal] = useState(null);
    const [valorCobrado, setValorCobrado] = useState(null);

    const voltar = () => {
        navegador('/appointments');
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
            cliente_nome: clienteNome,
            data_inicio: dataInicio,
            data_fim: dataFim,
            serviceId: parseInt(serviceId)
        };
        try {
            const resposta = await post('appointments', objeto);
            alert(
                `Agendamento criado com sucesso!\n` +
                `Tempo real: ${resposta.tempo_real?.toFixed(1)} min\n` +
                `Valor cobrado: R$ ${Number(resposta.valor_cobrado).toFixed(2)}`
            );
            voltar();
        } catch (error) {
            alert('Erro ao inserir: ' + error);
        }
    };

    const alterar = async () => {
        const objeto = {
            cliente_nome: clienteNome,
            data_inicio: dataInicio,
            data_fim: dataFim,
            serviceId: parseInt(serviceId)
        };
        try {
            const resposta = await put('appointments/' + id, objeto);
            alert(
                `Agendamento atualizado com sucesso!\n` +
                `Tempo real: ${resposta.tempo_real?.toFixed(1)} min\n` +
                `Valor cobrado: R$ ${Number(resposta.valor_cobrado).toFixed(2)}`
            );
            voltar();
        } catch (error) {
            alert('Erro ao alterar: ' + error);
        }
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {
        // Primeiro carrega os serviços, depois (se edição) carrega o agendamento
        const carregar = async () => {
            try {
                const lista = await get('services');
                setServices(lista);

                if (id) {
                    const resposta = await get('appointments/' + id);
                    setClienteNome(resposta.cliente_nome);
                    const fmtDate = (str) => str ? str.slice(0, 16) : '';
                    setDataInicio(fmtDate(resposta.data_inicio));
                    setDataFim(fmtDate(resposta.data_fim));
                    setServiceId(resposta.ServiceId || resposta.serviceId || '');
                    setTempoReal(resposta.tempo_real);
                    setValorCobrado(resposta.valor_cobrado);
                }
            } catch (error) {
                alert('Erro ao carregar dados: ' + error);
            }
        };
        carregar();
    }, []);

    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-lg-7">
                    <div className="card shadow border-0">
                        <div className="card-header bg-success text-white py-3">
                            <h5 className="mb-0">
                                <i className="bi bi-calendar-plus me-2" />
                                {id ? 'Editar Agendamento' : 'Novo Agendamento'}
                            </h5>
                        </div>
                        <div className="card-body p-4">
                            <div className="mb-3">
                                <label className="form-label fw-bold">Nome do Cliente</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Nome completo do cliente"
                                    onChange={(e) => setClienteNome(e.target.value)}
                                    value={clienteNome}
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-bold">Serviço</label>
                                <select
                                    className="form-select"
                                    onChange={(e) => setServiceId(e.target.value)}
                                    value={serviceId}
                                >
                                    <option value="">-- Selecione um serviço --</option>
                                    {services.map((s) => (
                                        <option key={s.id} value={s.id}>
                                            {s.nome} — R$ {Number(s.valor).toFixed(2)} ({s.duracao_estimada} min)
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-bold">Data/Hora de Início</label>
                                    <input
                                        type="datetime-local"
                                        className="form-control"
                                        onChange={(e) => setDataInicio(e.target.value)}
                                        value={dataInicio}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-bold">Data/Hora de Fim</label>
                                    <input
                                        type="datetime-local"
                                        className="form-control"
                                        onChange={(e) => setDataFim(e.target.value)}
                                        value={dataFim}
                                    />
                                </div>
                            </div>

                            {(tempoReal !== null || valorCobrado !== null) && (
                                <div className="alert alert-info">
                                    <strong>Valores do agendamento atual:</strong><br />
                                    Tempo real: <code>{tempoReal?.toFixed(1)} min</code>
                                    &nbsp;|&nbsp;
                                    Valor cobrado: <strong>R$ {Number(valorCobrado).toFixed(2)}</strong>
                                </div>
                            )}

                            <div className="alert alert-secondary small">
                                <i className="bi bi-info-circle me-1" />
                                O <strong>tempo real</strong> e o <strong>valor cobrado</strong> são calculados automaticamente pela API com base nas datas e no serviço selecionado.
                            </div>

                            <hr />
                            <div className="d-flex justify-content-between">
                                <button onClick={voltar} className="btn btn-link text-muted">
                                    Voltar para a lista
                                </button>
                                <button onClick={salvar} className="btn btn-success px-5">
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

export default PaginaAppointmentCadastro;
