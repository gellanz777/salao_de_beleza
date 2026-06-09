const express = require('express');
const app = express();
const sequelize = require('./config/database');

const Service = require('./models/Service');
const Appointment = require('./models/Appointment');

const cors = require('cors');
app.use(express.json());
app.use(cors());

sequelize.sync()
  .then(() => {
    console.log("Banco sincronizado");
    app.listen(3000, () => {
      console.log("Rodando na porta 3000");
    });
  })
  .catch(err => {
    console.error("Erro ao conectar no banco:", err);
  });

// ================= SERVICES =================

app.post('/services', async (req, res) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json(service);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

app.get('/services', async (req, res) => {
  try {
    res.json(await Service.findAll());
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

app.get('/services/:id', async (req, res) => {
  try {
    const s = await Service.findByPk(req.params.id);
    if (!s) return res.sendStatus(404);
    res.json(s);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

app.put('/services/:id', async (req, res) => {
  try {
    const s = await Service.findByPk(req.params.id);
    if (!s) return res.sendStatus(404);
    await s.update(req.body);
    res.json(s);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

app.delete('/services/:id', async (req, res) => {
  try {
    const s = await Service.findByPk(req.params.id);
    if (!s) return res.sendStatus(404);
    await s.destroy();
    res.sendStatus(204);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// ================= APPOINTMENTS =================

// Função auxiliar que calcula tempo_real e valor_cobrado
async function calcularValores(data_inicio, data_fim, serviceId) {
  const service = await Service.findByPk(serviceId);
  if (!service) return null;

  const inicio = new Date(data_inicio);
  const fim = new Date(data_fim);

  if (fim <= inicio) return { erro: "Data final deve ser maior que a inicial" };

  const tempo_real = (fim - inicio) / (1000 * 60);
  const valor_cobrado = (tempo_real / service.duracao_estimada) * service.valor;

  return { service, tempo_real, valor_cobrado };
}

app.post('/appointments', async (req, res) => {
  try {
    const { cliente_nome, data_inicio, data_fim, serviceId } = req.body;

    const service = await Service.findByPk(serviceId);
    if (!service) return res.status(404).json({ erro: "Serviço não encontrado" });

    const calc = await calcularValores(data_inicio, data_fim, serviceId);
    if (!calc) return res.status(404).json({ erro: "Serviço não encontrado" });
    if (calc.erro) return res.status(400).json({ erro: calc.erro });

    const a = await Appointment.create({
      cliente_nome,
      data_inicio,
      data_fim,
      tempo_real: calc.tempo_real,
      valor_cobrado: calc.valor_cobrado,
      ServiceId: serviceId
    });

    res.status(201).json(a);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

app.get('/appointments', async (req, res) => {
  try {
    res.json(await Appointment.findAll({ include: Service }));
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

app.get('/appointments/:id', async (req, res) => {
  try {
    const a = await Appointment.findByPk(req.params.id, { include: Service });
    if (!a) return res.sendStatus(404);
    res.json(a);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// PUT recalcula tempo_real e valor_cobrado com base nas novas datas/serviço
app.put('/appointments/:id', async (req, res) => {
  try {
    const a = await Appointment.findByPk(req.params.id);
    if (!a) return res.sendStatus(404);

    const { cliente_nome, data_inicio, data_fim, serviceId } = req.body;

    const novoServiceId = serviceId || a.ServiceId;
    const novaInicio    = data_inicio || a.data_inicio;
    const novaFim       = data_fim    || a.data_fim;

    const calc = await calcularValores(novaInicio, novaFim, novoServiceId);
    if (!calc) return res.status(404).json({ erro: "Serviço não encontrado" });
    if (calc.erro) return res.status(400).json({ erro: calc.erro });

    await a.update({
      cliente_nome: cliente_nome || a.cliente_nome,
      data_inicio:  novaInicio,
      data_fim:     novaFim,
      tempo_real:   calc.tempo_real,
      valor_cobrado: calc.valor_cobrado,
      ServiceId:    novoServiceId
    });

    res.json(a);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

app.delete('/appointments/:id', async (req, res) => {
  try {
    const a = await Appointment.findByPk(req.params.id);
    if (!a) return res.sendStatus(404);
    await a.destroy();
    res.sendStatus(204);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});
