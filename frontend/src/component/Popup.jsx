import { useEffect, useRef } from 'react';
import '../styles/Popup.css';

export default function Popup({ open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={dialogRef} className="popup" onClose={onClose}>
      <h2>Message sent!</h2>
      <p>Thanks, I’ll get back to you soon.</p>
      <button className='close' type="button" onClick={onClose}>
        Close
      </button>
    </dialog>
  );
}