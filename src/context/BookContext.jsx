import { createContext, useContext, useState, useEffect } from 'react';
import { getBooks, saveBooks, generateId } from '../utils/localStorage';
import { initialBooks } from '../utils/initialData';

const BookContext = createContext();

export const useBooks = () => {
    const context = useContext(BookContext);
    if (!context) {
        throw new Error('useBooks must be used within a BookProvider');
    }
    return context;
};

export const BookProvider = ({ children }) => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);

    // Load books from localStorage on mount
    useEffect(() => {
        const loadBooks = () => {
            setLoading(true);
            // Simulate API delay
            setTimeout(() => {
                const storedBooks = getBooks();
                if (storedBooks) {
                    setBooks(storedBooks);
                } else {
                    // Initialize with sample data
                    setBooks(initialBooks);
                    saveBooks(initialBooks);
                }
                setLoading(false);
            }, 500);
        };
        loadBooks();
    }, []);

    // Show toast notification
    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    // Add a new book
    const addBook = (bookData) => {
        const newBook = {
            ...bookData,
            id: generateId(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        const updatedBooks = [...books, newBook];
        setBooks(updatedBooks);
        saveBooks(updatedBooks);
        showToast('Buku berhasil ditambahkan!');
        return newBook;
    };

    // Update an existing book
    const updateBook = (id, bookData) => {
        const updatedBooks = books.map(book =>
            book.id === id
                ? { ...book, ...bookData, updatedAt: new Date().toISOString() }
                : book
        );
        setBooks(updatedBooks);
        saveBooks(updatedBooks);
        showToast('Buku berhasil diperbarui!');
    };

    // Delete a book
    const deleteBook = (id) => {
        const updatedBooks = books.filter(book => book.id !== id);
        setBooks(updatedBooks);
        saveBooks(updatedBooks);
        showToast('Buku berhasil dihapus!', 'info');
    };

    // Get a single book by ID
    const getBookById = (id) => {
        return books.find(book => book.id === id);
    };

    const value = {
        books,
        loading,
        toast,
        addBook,
        updateBook,
        deleteBook,
        getBookById,
        showToast
    };

    return (
        <BookContext.Provider value={value}>
            {children}
        </BookContext.Provider>
    );
};
