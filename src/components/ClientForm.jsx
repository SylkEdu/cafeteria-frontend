import { useEffect, useState } from 'react';

const initialState = {
  nome_completo: '',
  email: '',
  telefone: '',
};

function ClientForm({ onSubmit }) {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const [timerId, setTimerId] = useState(null);

  useEffect(() => {
    if (message) {
      const timeout = setTimeout(() => {
        setMessage('');
        setStatus('idle');
      }, 3500);
      setTimerId(timeout);
      return () => clearTimeout(timeout);
    }
    return undefined;
  }, [message]);

  useEffect(() => {
    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, [timerId]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('loading');
    setMessage('');
    try {
      await onSubmit(formData);
      setStatus('success');
      setMessage('Cliente cadastrado com sucesso!');
      setFormData(initialState);
    } catch (error) {
      setStatus('error');
      setMessage(error.message || 'Não foi possível cadastrar o cliente.');
    }
  }

  return (
    <section className="client-form">
      <p className="client-form__eyebrow">Clube Aurora</p>
      <h2>Cadastre um novo cliente</h2>
      <p>Registre apaixonados por café para liberar recompensas, brindes e convites exclusivos.</p>
      <form onSubmit={handleSubmit}>
        <label>
          Nome completo
          <input
            name="nome_completo"
            value={formData.nome_completo}
            onChange={handleChange}
            placeholder="Ex.: Ana Oliveira"
            required
          />
        </label>
        <label>
          E-mail
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="ana@email.com"
            required
          />
        </label>
        <label>
          Telefone
          <input
            name="telefone"
            value={formData.telefone}
            onChange={handleChange}
            placeholder="(11) 99999-9999"
          />
        </label>
        <button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Enviando...' : 'Salvar e sincronizar'}
        </button>
        {message && (
          <p className={`client-form__message client-form__message--${status}`}>{message}</p>
        )}
      </form>
    </section>
  );
}

export default ClientForm;
