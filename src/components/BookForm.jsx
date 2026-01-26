import { useState, useEffect } from 'react';
import { categories } from '../utils/initialData';
import './BookForm.css';

const BookForm = ({ book, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        title: '',
        author: '',
        year: new Date().getFullYear(),
        category: 'Fiksi',
        description: '',
        coverUrl: ''
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (book) {
            setFormData({
                title: book.title || '',
                author: book.author || '',
                year: book.year || new Date().getFullYear(),
                category: book.category || 'Fiksi',
                description: book.description || '',
                coverUrl: book.coverUrl || ''
            });
        }
    }, [book]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'year' ? parseInt(value) || '' : value
        }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = 'Judul wajib diisi';
        if (!formData.author.trim()) newErrors.author = 'Penulis wajib diisi';
        if (!formData.year || formData.year < 1000 || formData.year > new Date().getFullYear() + 1) {
            newErrors.year = 'Tahun tidak valid';
        }
        if (!formData.description.trim()) newErrors.description = 'Deskripsi wajib diisi';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            // If no cover URL provided, use a default
            const finalData = {
                ...formData,
                coverUrl: formData.coverUrl.trim() || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop'
            };
            onSubmit(finalData);
        }
    };

    return (
        <form className="book-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="title">Judul Buku *</label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Masukkan judul buku"
                    className={errors.title ? 'error' : ''}
                />
                {errors.title && <span className="error-message">{errors.title}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="author">Penulis *</label>
                <input
                    type="text"
                    id="author"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    placeholder="Masukkan nama penulis"
                    className={errors.author ? 'error' : ''}
                />
                {errors.author && <span className="error-message">{errors.author}</span>}
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="year">Tahun Terbit *</label>
                    <input
                        type="number"
                        id="year"
                        name="year"
                        value={formData.year}
                        onChange={handleChange}
                        min="1000"
                        max={new Date().getFullYear() + 1}
                        className={errors.year ? 'error' : ''}
                    />
                    {errors.year && <span className="error-message">{errors.year}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="category">Kategori</label>
                    <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="description">Deskripsi *</label>
                <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Masukkan deskripsi singkat buku"
                    rows="3"
                    className={errors.description ? 'error' : ''}
                />
                {errors.description && <span className="error-message">{errors.description}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="coverUrl">URL Cover (opsional)</label>
                <input
                    type="url"
                    id="coverUrl"
                    name="coverUrl"
                    value={formData.coverUrl}
                    onChange={handleChange}
                    placeholder="https://example.com/cover.jpg"
                />
                <span className="helper-text">Kosongkan untuk menggunakan cover default</span>
            </div>

            <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={onCancel}>
                    Batal
                </button>
                <button type="submit" className="btn-submit">
                    {book ? 'Perbarui Buku' : 'Tambah Buku'}
                </button>
            </div>
        </form>
    );
};

export default BookForm;
