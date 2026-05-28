import React from "react";
import ProductItem from "./item";

export default function ProductsList({ items, onEdit, onDelete }) {
  const products = Array.isArray(items) ? items : [];

  if (products.length === 0) {
    return <div className="empty">В каталоге пока нет товаров</div>;
  }

  return (
    <div className="list">
      {products.map((product) => (
        <ProductItem
          key={product.id}
          product={product}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
