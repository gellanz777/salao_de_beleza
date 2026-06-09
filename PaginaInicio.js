function PaginaInicio() {
    return (
        <div className="container my-5">
            <div className="text-center mb-5">
                <i className="bi bi-scissors display-1 text-dark" />
                <h1 className="mt-3 fw-bold">Salão Angelo</h1>
                <p className="text-muted fs-5">Sistema de Gerenciamento de Serviços e Agendamentos</p>
            </div>
            <div className="row justify-content-center g-4">
                <div className="col-md-5">
                    <div className="card shadow-sm border-0 text-center p-4">
                        <i className="bi bi-card-list display-4 text-primary mb-3" />
                        <h4 className="fw-bold">Serviços</h4>
                        <p className="text-muted">Cadastre e gerencie os serviços oferecidos pelo salão.</p>
                        <a href="/services" className="btn btn-primary mt-2">
                            <i className="bi bi-arrow-right-circle me-2" />
                            Acessar
                        </a>
                    </div>
                </div>
                <div className="col-md-5">
                    <div className="card shadow-sm border-0 text-center p-4">
                        <i className="bi bi-calendar-check display-4 text-success mb-3" />
                        <h4 className="fw-bold">Agendamentos</h4>
                        <p className="text-muted">Gerencie os agendamentos dos clientes do salão.</p>
                        <a href="/appointments" className="btn btn-success mt-2">
                            <i className="bi bi-arrow-right-circle me-2" />
                            Acessar
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PaginaInicio;
