import Menu from './componentes/Menu';
import PaginaInicio from './componentes/PaginaInicio';
import PaginaServiceLista from './componentes/PaginaServiceLista';
import PaginaServiceCadastro from './componentes/PaginaServiceCadastro';
import PaginaAppointmentLista from './componentes/PaginaAppointmentLista';
import PaginaAppointmentCadastro from './componentes/PaginaAppointmentCadastro';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Menu />

        <Routes>
          <Route path='/' element={<PaginaInicio />} />
          <Route path='/services' element={<PaginaServiceLista />} />
          <Route path='/service' element={<PaginaServiceCadastro />} />
          <Route path='/service/:id' element={<PaginaServiceCadastro />} />
          <Route path='/appointments' element={<PaginaAppointmentLista />} />
          <Route path='/appointment' element={<PaginaAppointmentCadastro />} />
          <Route path='/appointment/:id' element={<PaginaAppointmentCadastro />} />
        </Routes>

      </BrowserRouter>
    </div>
  );
}

export default App;
