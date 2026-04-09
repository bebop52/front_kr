// =============================================
// src/App.jsx — React SPA
// Практика 4: React + API (CRUD)
// Практика 7: email, first_name, last_name
// Практика 8: JWT аутентификация
// Практика 9: Refresh-токены
// Практика 10: Хранение токенов на фронтенде
// Практика 11: RBAC — видимость UI по роли
// Практика 19: Мигрировано под Vite (ES-модули, убраны CDN-скрипты)
// Практика 22: GraphQL-вкладка для запросов через Apollo
// =============================================

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useQuery, gql } from '@apollo/client';
import { api } from './api-client';

// ========== Утилита: роль из токена ==========
function getRoleFromToken() {
  try {
    const token = localStorage.getItem('accessToken');
    if (!token) return null;
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.role || null;
  } catch {
    return null;
  }
}

// ========== Toast ==========
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);
  return <div className={`toast toast--${type}`}>{message}</div>;
}

// ========== Stars ==========
function Stars({ rating }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const stars = '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
  return <span className="stars">{stars} {rating}</span>;
}

// ========== Бейдж роли ==========
const ROLE_LABELS = { user: 'Пользователь', seller: 'Продавец', admin: 'Администратор' };
const ROLE_COLORS = { user: 'roleUser', seller: 'roleSeller', admin: 'roleAdmin' };

function RoleBadge({ role }) {
  return (
    <span className={`roleBadge ${ROLE_COLORS[role] || ''}`}>
      {ROLE_LABELS[role] || role}
    </span>
  );
}

// ========== Строка товара ==========
function ProductItem({ product, onEdit, onDelete, canEdit, canDelete }) {
  return (
    <div className="productRow">
      <div className="productMain">
        <div className="productId">#{product.id}</div>
        <div className="productName">{product.name}</div>
        <div className="productCategory">{product.category}</div>
        <div className="productPrice">{product.price.toLocaleString('ru-RU')} ₽</div>
        <div className="productStock">Склад: {product.stock} шт.</div>
        <Stars rating={product.rating || 0} />
      </div>
      <div className="productActions">
        {canEdit && <button className="btn btn--sm" onClick={() => onEdit(product)}>Ред.</button>}
        {canDelete && <button className="btn btn--sm btn--danger" onClick={() => onDelete(product.id)}>Удалить</button>}
      </div>
    </div>
  );
}

// ========== Список товаров ==========
function ProductList({ products, onEdit, onDelete, role }) {
  const canEdit = role === 'seller' || role === 'admin';
  const canDelete = role === 'admin';

  if (!products.length) return <div className="empty">Товаров пока нет</div>;
  return (
    <div className="productList">
      {products.map((p) => (
        <ProductItem
          key={p.id}
          product={p}
          onEdit={onEdit}
          onDelete={onDelete}
          canEdit={canEdit}
          canDelete={canDelete}
        />
      ))}
    </div>
  );
}

// ========== Форма товара ==========
function ProductForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial || { name: '', category: '', description: '', price: '', stock: '', rating: '' }
  );
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div className="modal">
      <div className="modalBox">
        <h3>{initial ? 'Редактировать товар' : 'Добавить товар'}</h3>
        <div className="formGrid">
          <label>Название<input value={form.name} onChange={set('name')} /></label>
          <label>Категория<input value={form.category} onChange={set('category')} /></label>
          <label>Описание<input value={form.description} onChange={set('description')} /></label>
          <label>Цена<input type="number" value={form.price} onChange={set('price')} /></label>
          <label>Склад<input type="number" value={form.stock} onChange={set('stock')} /></label>
          <label>Рейтинг<input type="number" step="0.1" min="0" max="5" value={form.rating} onChange={set('rating')} /></label>
        </div>
        <div className="modalActions">
          <button className="btn" onClick={() => onSave(form)}>Сохранить</button>
          <button className="btn btn--outline" onClick={onCancel}>Отмена</button>
        </div>
      </div>
    </div>
  );
}

// ========== GraphQL вкладка (Практика 22) ==========
const GQL_PRODUCTS = gql`
  query GetProducts {
    products {
      id
      name
      category
      price
      stock
      rating
    }
  }
`;

const GQL_STATS = gql`
  query GetStats {
    stats {
      totalProducts
      totalStock
      avgPrice
      categories
    }
  }
`;

function GraphQLTab() {
  const [activeQuery, setActiveQuery] = useState('products');
  const { data: productsData, loading: prodLoading, error: prodError, refetch: refetchProducts } = useQuery(GQL_PRODUCTS, { skip: activeQuery !== 'products' });
  const { data: statsData, loading: statsLoading, error: statsError, refetch: refetchStats } = useQuery(GQL_STATS, { skip: activeQuery !== 'stats' });

  const loading = prodLoading || statsLoading;
  const error = prodError || statsError;

  return (
    <div className="graphqlTab">
      <div className="graphqlHeader">
        <h3>GraphQL Explorer <span className="badge badge--gql">Практика 22</span></h3>
        <p className="graphqlDesc">Запросы к GraphQL API через Apollo Client. Endpoint: <code>/graphql</code></p>
      </div>

      <div className="graphqlQueries">
        <button
          className={`btn btn--sm ${activeQuery === 'products' ? '' : 'btn--outline'}`}
          onClick={() => { setActiveQuery('products'); refetchProducts && refetchProducts(); }}
        >
          query GetProducts
        </button>
        <button
          className={`btn btn--sm ${activeQuery === 'stats' ? '' : 'btn--outline'}`}
          onClick={() => { setActiveQuery('stats'); refetchStats && refetchStats(); }}
        >
          query GetStats
        </button>
      </div>

      <div className="graphqlBody">
        <div className="graphqlSchema">
          <div className="schemaLabel">Query</div>
          <pre className="codeBlock">
            {activeQuery === 'products'
              ? `query GetProducts {\n  products {\n    id\n    name\n    category\n    price\n    stock\n    rating\n  }\n}`
              : `query GetStats {\n  stats {\n    totalProducts\n    totalStock\n    avgPrice\n    categories\n  }\n}`}
          </pre>
        </div>

        <div className="graphqlResult">
          <div className="schemaLabel">Response</div>
          {loading && <div className="empty">Загрузка...</div>}
          {error && <pre className="codeBlock codeBlock--error">Error: {error.message}</pre>}
          {!loading && !error && activeQuery === 'products' && productsData && (
            <pre className="codeBlock">{JSON.stringify(productsData.products, null, 2)}</pre>
          )}
          {!loading && !error && activeQuery === 'stats' && statsData && (
            <pre className="codeBlock">{JSON.stringify(statsData.stats, null, 2)}</pre>
          )}
        </div>
      </div>
    </div>
  );
}

// ========== Страница товаров ==========
function ProductsPage({ currentUser, onLogout, onUsersPage }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editProduct, setEditProduct] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('products'); // 'products' | 'graphql'

  const role = currentUser?.role;
  const canAdd = role === 'seller' || role === 'admin';

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
  }, []);

  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getProducts();
      setProducts(data);
    } catch {
      showToast('Ошибка загрузки товаров', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => { loadProducts(); }, [loadProducts]);

  const handleDelete = async (id) => {
    if (!confirm('Удалить товар?')) return;
    try {
      await api.deleteProduct(id);
      setProducts((pp) => pp.filter((p) => p.id !== id));
      showToast('Товар удалён', 'success');
    } catch {
      showToast('Ошибка удаления', 'error');
    }
  };

  const handleSave = async (form) => {
    try {
      if (editProduct) {
        const updated = await api.updateProduct(editProduct.id, form);
        setProducts((pp) => pp.map((p) => (p.id === updated.id ? updated : p)));
        showToast('Товар обновлён', 'success');
        setEditProduct(null);
      } else {
        const created = await api.createProduct(form);
        setProducts((pp) => [...pp, created]);
        showToast('Товар добавлен', 'success');
        setShowAdd(false);
      }
    } catch {
      showToast('Ошибка сохранения', 'error');
    }
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <header className="header">
        <div className="headerLeft">
          <h1>Digital Store</h1>
          <span className="headerVersion">v2.0 · Vite</span>
        </div>
        <div className="headerRight">
          {currentUser && (
            <div className="userInfo">
              <span>{currentUser.first_name} {currentUser.last_name}</span>
              <RoleBadge role={role} />
            </div>
          )}
          {role === 'admin' && (
            <button className="btn btn--sm btn--outline" onClick={onUsersPage}>
              Пользователи
            </button>
          )}
          <button className="btn btn--sm btn--outline" onClick={onLogout}>Выйти</button>
        </div>
      </header>

      <div className="tabs">
        <button className={`tab ${activeTab === 'products' ? 'tab--active' : ''}`} onClick={() => setActiveTab('products')}>
          Товары
        </button>
        <button className={`tab ${activeTab === 'graphql' ? 'tab--active' : ''}`} onClick={() => setActiveTab('graphql')}>
          GraphQL <span className="badge badge--gql">П22</span>
        </button>
      </div>

      {activeTab === 'graphql' ? (
        <GraphQLTab />
      ) : (
        <main className="main">
          <div className="toolbar">
            <input
              className="searchInput"
              placeholder="Поиск товаров..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {canAdd && (
              <button className="btn" onClick={() => setShowAdd(true)}>+ Добавить товар</button>
            )}
          </div>

          {loading ? (
            <div className="empty">Загрузка...</div>
          ) : (
            <ProductList
              products={filtered}
              onEdit={setEditProduct}
              onDelete={handleDelete}
              role={role}
            />
          )}
        </main>
      )}

      {(showAdd || editProduct) && (
        <ProductForm
          initial={editProduct}
          onSave={handleSave}
          onCancel={() => { setShowAdd(false); setEditProduct(null); }}
        />
      )}
    </div>
  );
}

// ========== Страница пользователей (admin) ==========
function UsersPage({ onBack }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const showToast = useCallback((msg, type = 'info') => setToast({ message: msg, type }), []);

  useEffect(() => {
    api.getUsers()
      .then(setUsers)
      .catch(() => showToast('Ошибка загрузки', 'error'))
      .finally(() => setLoading(false));
  }, [showToast]);

  const handleBlock = async (id) => {
    if (!confirm('Заблокировать пользователя?')) return;
    try {
      await api.blockUser(id);
      setUsers((uu) => uu.map((u) => (u.id === id ? { ...u, blocked: true } : u)));
      showToast('Пользователь заблокирован', 'success');
    } catch {
      showToast('Ошибка блокировки', 'error');
    }
  };

  return (
    <div className="page">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <header className="header">
        <h1>Пользователи</h1>
        <button className="btn btn--sm btn--outline" onClick={onBack}>← Назад</button>
      </header>
      <main className="main">
        {loading ? (
          <div className="empty">Загрузка...</div>
        ) : (
          <div className="productList">
            {users.map((u) => (
              <div key={u.id} className={`productRow ${u.blocked ? 'productRow--blocked' : ''}`}>
                <div className="productMain">
                  <div className="productId">#{u.id}</div>
                  <div className="productName">{u.first_name} {u.last_name}</div>
                  <div className="productCategory">{u.email}</div>
                  <RoleBadge role={u.role} />
                  {u.blocked && <span className="badge badge--danger">Заблокирован</span>}
                </div>
                <div className="productActions">
                  {!u.blocked && (
                    <button className="btn btn--sm btn--danger" onClick={() => handleBlock(u.id)}>Блок</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

// ========== Страница авторизации ==========
function AuthPage({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ email: '', password: '', first_name: '', last_name: '', role: 'user' });
  const [error, setError] = useState('');

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    setError('');
    try {
      if (mode === 'login') {
        const { accessToken, refreshToken } = await api.login(form.email, form.password);
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
      } else {
        await api.register(form.email, form.password, form.first_name, form.last_name, form.role);
        const { accessToken, refreshToken } = await api.login(form.email, form.password);
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
      }
      const me = await api.me();
      onAuth(me);
    } catch (e) {
      setError(e.response?.data?.error || 'Ошибка');
    }
  };

  return (
    <div className="authPage">
      <div className="authBox">
        <h2>Digital Store</h2>
        <div className="authTabs">
          <button className={`tab ${mode === 'login' ? 'tab--active' : ''}`} onClick={() => setMode('login')}>Вход</button>
          <button className={`tab ${mode === 'register' ? 'tab--active' : ''}`} onClick={() => setMode('register')}>Регистрация</button>
        </div>
        {mode === 'register' && (
          <>
            <input placeholder="Имя" value={form.first_name} onChange={set('first_name')} />
            <input placeholder="Фамилия" value={form.last_name} onChange={set('last_name')} />
            <select value={form.role} onChange={set('role')}>
              <option value="user">Пользователь</option>
              <option value="seller">Продавец</option>
              <option value="admin">Администратор</option>
            </select>
          </>
        )}
        <input placeholder="Email" type="email" value={form.email} onChange={set('email')} />
        <input placeholder="Пароль" type="password" value={form.password} onChange={set('password')} />
        {error && <div className="formError">{error}</div>}
        <button className="btn" style={{ width: '100%' }} onClick={handleSubmit}>
          {mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
        </button>
      </div>
    </div>
  );
}

// ========== App (корень) ==========
export default function App() {
  const [authed, setAuthed] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [page, setPage] = useState('products');

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) return;
    api.me()
      .then((user) => { setCurrentUser(user); setAuthed(true); })
      .catch(() => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      });
  }, []);

  const handleAuth = (user) => { setCurrentUser(user); setAuthed(true); };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    setAuthed(false);
    setCurrentUser(null);
    setPage('products');
  };

  if (authed === null) {
    return <div className="authPage"><div className="empty">Загрузка...</div></div>;
  }

  if (!authed) return <AuthPage onAuth={handleAuth} />;

  if (page === 'users') {
    return <UsersPage onBack={() => setPage('products')} />;
  }

  return (
    <ProductsPage
      currentUser={currentUser}
      onLogout={handleLogout}
      onUsersPage={() => setPage('users')}
    />
  );
}
