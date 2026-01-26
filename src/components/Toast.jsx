import { useEffect, useState } from 'react';
import { FiCheckCircle, FiAlertCircle, FiInfo, FiAlertTriangle, FiX } from 'react-icons/fi';
import './Toast.css';

const Toast = ({ message, type = 'success', onClose }) => {
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const exitTimer = setTimeout(() => {
            setIsExiting(true);
        }, 2700);

        const closeTimer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => {
            clearTimeout(exitTimer);
            clearTimeout(closeTimer);
        };
    }, [onClose]);

    const icons = {
        success: <FiCheckCircle className="toast-icon-svg" />,
        error: <FiAlertCircle className="toast-icon-svg" />,
        info: <FiInfo className="toast-icon-svg" />,
        warning: <FiAlertTriangle className="toast-icon-svg" />
    };

    return (
        <div className={`toast toast-${type} ${isExiting ? 'exiting' : ''}`}>
            <span className="toast-icon">{icons[type]}</span>
            <span className="toast-message">{message}</span>
            <button className="toast-close" onClick={onClose}>
                <FiX />
            </button>
        </div>
    );
};

export default Toast;
