import React, { useEffect, useState } from "react";

export default function ProductModal({
  open,
  mode,
  initialProduct,
  onClose,
  onSubmit,
}) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [rating, setRating] = useState("");

  useEffect(() => {
    if (!open) return;

    if (mode === "edit" && initialProduct) {
      setName(initialProduct.name ?? "");
      setCategory(initialProduct.category ?? "");
      setDescription(initialProduct.description ?? "");
      setPrice(initialProduct.price ?? "");
      setStock(initialProduct.stock ?? "");
      setRating(initialProduct.rating ?? "");
      return;
    }

    setName("");
    setCategory("");
    setDescription("");
    setPrice("");
    setStock("");
    setRating("");
  }, [open, mode, initialProduct]);

  if (!open) return null;

  const title = mode === "edit" ? "Изменить товар" : "Добавить товар";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Укажите название товара");
      return;
    }
    if (!category.trim()) {
      alert("Укажите категорию");
      return;
    }
    if (!description.trim()) {
      alert("Добавьте описание");
      return;
    }

    const priceNum = Number(price);
    const stockNum = Number(stock);
    const ratingNum = rating ? Number(rating) : 0;

    if (Number.isNaN(priceNum) || priceNum <= 0) {
      alert("Цена должна быть положительным числом");
      return;
    }

    if (Number.isNaN(stockNum) || stockNum < 0) {
      alert("Остаток не может быть отрицательным");
      return;
    }

    if (ratingNum < 0 || ratingNum > 5) {
      alert("Рейтинг должен быть от 0 до 5");
      return;
    }

    const productData = {
      name: name.trim(),
      category: category.trim(),
      description: description.trim(),
      price: priceNum,
      stock: stockNum,
      rating: ratingNum,
    };

    if (mode === "edit" && initialProduct) {
      productData.id = initialProduct.id;
    }

    onSubmit(productData);
  };

  return (
    <div className="backdrop" onMouseDown={onClose}>
      <div
        className="modal"
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal__header">
          <div className="modal__title">{title}</div>
          <button className="iconBtn" onClick={onClose} aria-label="Закрыть">
            X
          </button>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <label className="label">
            Название
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например, беспроводная клавиатура"
              required
            />
          </label>

          <label className="label">
            Категория
            <input
              className="input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Электроника"
              required
            />
          </label>

          <label className="label">
            Описание
            <textarea
              className="input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Краткое описание товара"
              rows="3"
              required
            />
          </label>

          <label className="label">
            Цена
            <input
              className="input"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="1500"
              required
            />
          </label>

          <label className="label">
            Остаток на складе
            <input
              className="input"
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              placeholder="20"
              required
            />
          </label>

          <label className="label">
            Рейтинг
            <input
              className="input"
              type="number"
              step="0.1"
              min="0"
              max="5"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              placeholder="4.7"
            />
          </label>

          <div className="modal__footer">
            <button type="button" className="btn" onClick={onClose}>
              Отмена
            </button>
            <button type="submit" className="btn btn--primary">
              {mode === "edit" ? "Сохранить" : "Добавить"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
