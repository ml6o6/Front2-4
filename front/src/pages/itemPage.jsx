import React, { useEffect, useState } from "react";
import "./itemPage.scss";
import ItemsList from "../components/itemList";
import ProductModal from "../components/itemModal";
import { api } from "../api/index";
import { useNavigate } from "react-router-dom";

export default function ItemsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [editingProduct, setEditingProduct] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      navigate("/login");
      return;
    }

    loadCurrentUser();
    loadItems();
  }, []);

  const loadCurrentUser = async () => {
    try {
      const user = await api.getMe();
      setCurrentUser(user);
    } catch (err) {
      console.error("Failed to load user", err);
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      navigate("/login");
    }
  };

  const loadItems = async () => {
    try {
      setLoading(true);
      const data = await api.getItems();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      alert("Не удалось загрузить каталог");
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setModalMode("create");
    setEditingProduct(null);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setModalMode("edit");
    setEditingProduct(product);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
  };

  const handleDelete = async (id) => {
    const ok = window.confirm("Удалить товар из каталога?");
    if (!ok) return;

    try {
      await api.deleteProduct(id);
      setItems((prev) => prev.filter((product) => product.id !== id));
      alert("Товар удалён");
    } catch (err) {
      console.error(err);
      alert("Не удалось удалить товар");
    }
  };

  const handleSubmitModal = async (payload) => {
    try {
      if (modalMode === "create") {
        const newProduct = await api.createProduct(payload);
        setItems((prev) => [...prev, newProduct]);
      } else {
        const updated = await api.updateProduct(payload.id, payload);
        setItems((prev) =>
          prev.map((product) => (product.id === payload.id ? updated : product)),
        );
      }
      closeModal();
    } catch (err) {
      console.error(err);
      alert("Не удалось сохранить товар");
    }
  };

  const canCreateOrEdit =
    currentUser && (currentUser.role === "seller" || currentUser.role === "admin");
  const canDelete = currentUser && currentUser.role === "admin";

  return (
    <div className="page">
      <header className="header">
        <div className="header__inner">
          <div className="brand">
            MarketDesk
          </div>
          <div className="header__right">
            {currentUser && `${currentUser.email} · ${currentUser.role}`}
            <button
              className="btn"
              onClick={() => {
                localStorage.removeItem("accessToken");
                localStorage.removeItem("refreshToken");
                navigate("/login");
              }}
            >
              Выйти
            </button>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <div className="toolbar">
            <div>
              <h1 className="title">Каталог товаров</h1>
              <p className="subtitle">
                Всего позиций: {items.length}. 
              </p>
            </div>
            {canCreateOrEdit && (
              <button className="btn btn--primary" onClick={openCreate}>
                Добавить товар
              </button>
            )}
          </div>

          {loading ? (
            <div className="empty">Загрузка каталога...</div>
          ) : (
            <ItemsList
              items={items}
              onEdit={canCreateOrEdit ? openEdit : null}
              onDelete={canDelete ? handleDelete : null}
            />
          )}
        </div>
      </main>

      <footer className="footer">
        <div className="footer__inner">
          MarketDesk · {new Date().getFullYear()}
        </div>
      </footer>

      {modalOpen && (
        <ProductModal
          open={modalOpen}
          mode={modalMode}
          initialProduct={editingProduct}
          onClose={closeModal}
          onSubmit={handleSubmitModal}
        />
      )}
    </div>
  );
}
