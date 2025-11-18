import { useEffect, useMemo, useState } from 'react';

function EntityFormCard({ title, description, fields, onSubmit, submitLabel = 'Salvar' }) {
  const initialState = useMemo(
    () =>
      fields.reduce(
        (acc, field) => ({
          ...acc,
          [field.name]: field.defaultValue ?? '',
        }),
        {}
      ),
    [fields]
  );

  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!message) return undefined;
    const timeout = setTimeout(() => {
      setMessage('');
      setStatus('idle');
    }, 3000);
    return () => clearTimeout(timeout);
  }, [message]);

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
      setFormData(initialState);
      setStatus('success');
      setMessage('Registro salvo com sucesso!');
    } catch (error) {
      setStatus('error');
      setMessage(error.message || 'Erro ao salvar registro.');
    }
  }

  return (
    <section className="entity-form">
      <p className="entity-form__eyebrow">Cadastro</p>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      <form onSubmit={handleSubmit}>
        {fields.map((field) => (
          <label key={field.name} className={field.disabled ? 'is-disabled' : ''}>
            {field.label}
            {field.type === 'textarea' ? (
              <textarea
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                required={field.required}
                rows={field.rows || 3}
                disabled={field.disabled}
              />
            ) : field.type === 'select' ? (
              <select
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required={field.required}
                disabled={field.disabled}
              >
                <option value="">Selecione</option>
                {field.options?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type || 'text'}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                required={field.required}
                min={field.min}
                step={field.step}
                disabled={field.disabled}
              />
            )}
            {field.helper && <small className="entity-form__helper">{field.helper}</small>}
          </label>
        ))}
        <button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Salvando...' : submitLabel}
        </button>
        {message && (
          <p className={`entity-form__message entity-form__message--${status}`}>{message}</p>
        )}
      </form>
    </section>
  );
}

export default EntityFormCard;
