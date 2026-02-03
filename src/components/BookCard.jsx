import { FiEdit2, FiTrash2, FiCalendar, FiUser } from 'react-icons/fi';
import './BookCard.css';

const BookCard = ({ book, onEdit, onDelete, viewMode = 'grid' }) => {
    const getCategoryColor = (category) => {
        const colors = {
            'Fiksi': '#8b5cf6',
            'Non-Fiksi': '#06b6d4',
            'Teknologi': '#10b981',
            'Sains': '#f59e0b',
            'Sejarah': '#ef4444'
        };
        return colors[category] || '#6b7280';
    };

    if (viewMode === 'list') {
        return (
            <article className="book-card-list">
                <div className="book-list-cover">
                    <img
                        src={book.coverUrl}
                        alt={`Cover ${book.title}`}
                        className="book-list-img"
                        onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop';
                        }}
                    />
                </div>
                <div className="book-list-content">
                    <div className="book-list-header">
                        <span
                            className="book-list-category"
                            style={{ backgroundColor: getCategoryColor(book.category) }}
                        >
                            {book.category}
                        </span>
                        <h3 className="book-list-title">{book.title}</h3>
                    </div>
                    <div className="book-list-meta">
                        <span className="book-list-author">
                            <FiUser /> {book.author}
                        </span>
                        <span className="book-list-year">
                            <FiCalendar /> {book.year}
                        </span>
                    </div>
                    <p className="book-list-description">{book.description}</p>
                </div>
                <div className="book-list-actions">
                    <button
                        className="btn-list-action btn-list-edit"
                        onClick={() => onEdit(book)}
                        title="Edit buku"
                    >
                        <FiEdit2 />
                    </button>
                    <button
                        className="btn-list-action btn-list-delete"
                        onClick={() => onDelete(book)}
                        title="Hapus buku"
                    >
                        <FiTrash2 />
                    </button>
                </div>
            </article>
        );
    }

    return (
        <article className="book-card">
            <div className="book-cover-wrapper">
                <img
                    src={book.coverUrl}
                    alt={`Cover ${book.title}`}
                    className="book-cover"
                    onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop';
                    }}
                />
                <div className="book-overlay">
                    <button
                        className="btn-action btn-edit"
                        onClick={() => onEdit(book)}
                        title="Edit buku"
                    >
                        <FiEdit2 />
                    </button>
                    <button
                        className="btn-action btn-delete"
                        onClick={() => onDelete(book)}
                        title="Hapus buku"
                    >
                        <FiTrash2 />
                    </button>
                </div>
            </div>

            <div className="book-info">
                <span
                    className="book-category"
                    style={{ backgroundColor: getCategoryColor(book.category) }}
                >
                    {book.category}
                </span>
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">oleh {book.author}</p>
                <p className="book-year">{book.year}</p>
                <p className="book-description">{book.description}</p>
            </div>
        </article>
    );
};

export default BookCard;
