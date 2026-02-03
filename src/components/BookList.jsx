import { useState, useMemo } from 'react';
import { FiBookOpen, FiSearch, FiX, FiGrid, FiList, FiBook } from 'react-icons/fi';
import { categories } from '../utils/initialData';
import BookCard from './BookCard';
import './BookList.css';

const BookList = ({ books, loading, onEdit, onDelete }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Semua');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

    const filteredBooks = useMemo(() => {
        return books.filter(book => {
            const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                book.author.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === 'Semua' || book.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [books, searchQuery, selectedCategory]);

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Memuat data buku...</p>
            </div>
        );
    }

    return (
        <section className="book-list-section" id="catalog">
            <div className="book-list-container">
                <div className="section-header">
                    <h2 className="section-title">Katalog Buku</h2>
                    <p className="section-subtitle">Temukan buku favorit Anda dari koleksi kami</p>
                </div>

                <div className="filters-bar">
                    <div className="search-wrapper">
                        <span className="search-icon"><FiSearch /></span>
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Cari judul atau penulis..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        {searchQuery && (
                            <button
                                className="search-clear"
                                onClick={() => setSearchQuery('')}
                            >
                                <FiX />
                            </button>
                        )}
                    </div>

                    <div className="filter-group">
                        <select
                            className="category-filter"
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            <option value="Semua">Semua Kategori</option>
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>

                        <div className="view-toggle">
                            <button
                                className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                                onClick={() => setViewMode('grid')}
                                title="Grid View"
                            >
                                <FiGrid />
                            </button>
                            <button
                                className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                                onClick={() => setViewMode('list')}
                                title="List View"
                            >
                                <FiList />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="results-info">
                    Menampilkan <strong>{filteredBooks.length}</strong> dari <strong>{books.length}</strong> buku
                </div>

                {filteredBooks.length === 0 ? (
                    <div className="empty-state">
                        <span className="empty-icon"><FiBook /></span>
                        <h3>Tidak ada buku ditemukan</h3>
                        <p>Coba ubah kata kunci pencarian atau filter kategori</p>
                    </div>
                ) : (
                    <div className={`books-container ${viewMode}`}>
                        {filteredBooks.map(book => (
                            <BookCard
                                key={book.id}
                                book={book}
                                onEdit={onEdit}
                                onDelete={onDelete}
                                viewMode={viewMode}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default BookList;
