import React from 'react';
import styles from './Modal.module.css';

function Modal({ title, text, onClose, onAction, actionText }) {
  return (
    <div className={styles.modalOverlay} onClick={() => onClose(false)}>
      <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={() => onClose(false)}>×</button>
        <h2 className={styles.modalTitle}>{title}</h2>
        <p className={styles.modalText}>{text}</p>
        <button className={styles.actionButton} onClick={() => onAction(false)}>{actionText}</button>
      </div>
    </div>
  );
}

export default Modal;
