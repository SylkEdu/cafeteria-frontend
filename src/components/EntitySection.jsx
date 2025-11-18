function EntitySection({ id, title, description, columns, rows, dense = false }) {
  return (
    <section className={`entity-section ${dense ? 'entity-section--dense' : ''}`} id={id}>
      <div className="entity-section__header">
        <div>
          <p className="entity-section__eyebrow">Operação</p>
          <h2>{title}</h2>
        </div>
        <p>{description}</p>
      </div>
      <div className="entity-table" role="table">
        <div className="entity-table__row entity-table__row--head" role="row">
          {columns.map((column) => (
            <span key={column} role="columnheader">
              {column}
            </span>
          ))}
        </div>
        {rows.length === 0 ? (
          <p className="entity-table__empty">Nenhum registro encontrado.</p>
        ) : (
          rows.map((row) => (
            <div key={row.key} className="entity-table__row" role="row">
              {row.values.map((value, idx) => (
                <span key={`${row.key}-${idx}`} role="cell">
                  {value}
                </span>
              ))}
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default EntitySection;
