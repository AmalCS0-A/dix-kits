import { useEffect, useRef } from 'react';

// A small reusable dialog, used by the login form and the product form.
export default function Modal({ title, onClose, children }) {
  const ref = useRef(null);

  // showModal() gives us focus handling and the Escape key for free
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="modal-head">
        <h2>{title}</h2>
        <button type="button" className="close" onClick={onClose}>Close</button>
      </div>
      {children}
    </dialog>
  );
}
