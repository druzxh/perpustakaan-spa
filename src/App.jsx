import { useState } from 'react';
import { FiBook, FiBookOpen, FiAlertTriangle } from 'react-icons/fi';
import { BookProvider, useBooks } from './context/BookContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import Modal from './components/Modal';
import Toast from './components/Toast';
import './index.css';

const AppContent = () => {
  const { books, loading, toast, addBook, updateBook, deleteBook } = useBooks();
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [bookToDelete, setBookToDelete] = useState(null);

  const handleAddBook = () => {
    setEditingBook(null);
    setIsFormModalOpen(true);
  };

  const handleEditBook = (book) => {
    setEditingBook(book);
    setIsFormModalOpen(true);
  };

  const handleDeleteClick = (book) => {
    setBookToDelete(book);
    setIsDeleteModalOpen(true);
  };

  const handleFormSubmit = (formData) => {
    if (editingBook) {
      updateBook(editingBook.id, formData);
    } else {
      addBook(formData);
    }
    setIsFormModalOpen(false);
    setEditingBook(null);
  };

  const handleConfirmDelete = () => {
    if (bookToDelete) {
      deleteBook(bookToDelete.id);
    }
    setIsDeleteModalOpen(false);
    setBookToDelete(null);
  };

  return (
    <div className="app">
      <Navbar onAddBook={handleAddBook} />

      <main className="main-content">
        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="hero-container">
            <div className="hero-content">
              <h1 className="hero-title">
                Selamat Datang di <span className="gradient-text">Perpustakaan Digital</span>
              </h1>
              <p className="hero-subtitle">
                Jelajahi ribuan koleksi buku dari berbagai genre. Kelola katalog dengan mudah dan efisien.
              </p>
              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-number">{books.length}</span>
                  <span className="stat-label">Total Buku</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">5</span>
                  <span className="stat-label">Kategori</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Akses Online</span>
                </div>
              </div>
              <button className="hero-cta" onClick={handleAddBook}>
                Mulai Tambah Buku
              </button>
            </div>
          </div>
        </section>

        <BookList
          books={books}
          loading={loading}
          onEdit={handleEditBook}
          onDelete={handleDeleteClick}
        />
      </main>

      <Footer />

      {/* Add/Edit Book Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => {
          setIsFormModalOpen(false);
          setEditingBook(null);
        }}
        title={editingBook ? 'Edit Buku' : 'Tambah Buku Baru'}
      >
        <BookForm
          book={editingBook}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setIsFormModalOpen(false);
            setEditingBook(null);
          }}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setBookToDelete(null);
        }}
        title="Konfirmasi Hapus"
      >
        <div className="confirm-dialog">
          <span className="confirm-icon"><FiAlertTriangle /></span>
          <p className="confirm-message">
            Apakah Anda yakin ingin menghapus buku ini?
          </p>
          <p className="confirm-submessage">
            <strong>"{bookToDelete?.title}"</strong> oleh {bookToDelete?.author}
          </p>
          <div className="confirm-actions">
            <button
              className="btn-confirm-cancel"
              onClick={() => {
                setIsDeleteModalOpen(false);
                setBookToDelete(null);
              }}
            >
              Batal
            </button>
            <button
              className="btn-confirm-delete"
              onClick={handleConfirmDelete}
            >
              Hapus
            </button>
          </div>
        </div>
      </Modal>

      {/* Toast Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => { }}
        />
      )}
    </div>
  );
};

const App = () => {
  return (
    <BookProvider>
      <AppContent />
    </BookProvider>
  );
};

export default App;
