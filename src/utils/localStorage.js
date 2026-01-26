// LocalStorage helper functions

const STORAGE_KEY = 'perpustakaan_books';

export const getBooks = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return null;
    }
};

export const saveBooks = (books) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
};

export const generateId = () => {
    return `book_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};
