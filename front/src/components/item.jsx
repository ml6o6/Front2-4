import React from "react";

export default function ProductItem({ product, onEdit, onDelete }) {
  const handleEdit = () => {
    if (typeof onEdit === "function") {
      onEdit(product);
    }
  };

  const handleDelete = () => {
    if (typeof onDelete === "function") {
      onDelete(product.id);
    }
  };

  return (
    <article className="productCard">
      <div className="productCard__body">
        <div className="productCard__top">
          <div>
            <span className="productCard__category">
              {product.category || "Каталог"}
            </span>
            <h2 className="productCard__title">{product.name}</h2>
          </div>
          <span className="metric__value">#{product.id}</span>
        </div>

        <p className="productCard__description">
          {product.description || "Описание товара пока не заполнено."}
        </p>

        <div className="productCard__meta">
          <div className="metric">
            <span className="metric__label">Цена</span>
            <span className="metric__value">{product.price} руб.</span>
          </div>
          <div className="metric">
            <span className="metric__label">Остаток</span>
            <span className="metric__value">{product.stock} шт.</span>
          </div>
          <div className="metric">
            <span className="metric__label">Рейтинг</span>
            <span className="metric__value">{product.rating ?? 0}</span>
          </div>
        </div>
      </div>

      {(onEdit || onDelete) && (
        <div className="productCard__actions">
          {onEdit && (
            <button className="btn" onClick={handleEdit}>
              Изменить
            </button>
          )}
          {onDelete && (
            <button className="btn btn--danger" onClick={handleDelete}>
              Удалить
            </button>
          )}
        </div>
      )}
    </article>
  );
}
