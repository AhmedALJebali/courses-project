import { useEffect, useRef, useState } from "react";
import Modal from "./Modal";

export default function ConfirmModal({ text, onConfirm, onClose }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const cancelRef = useRef();

  useEffect(() => {
    cancelRef.current.focus();
  }, []);

  async function handleConfirm() {
    setBusy(true);
    try {
      await onConfirm();
    } catch {
      setError("Something went wrong, try again.");
      setBusy(false);
    }
  }

  return (
    <Modal title="Are you sure?" onClose={onClose}>
      <p>{text}</p>
      {error && <p className="error">{error}</p>}
      <div className="actions">
        <button ref={cancelRef} onClick={onClose}>Cancel</button>
        <button className="danger" onClick={handleConfirm} disabled={busy}>
          {busy ? "Deleting..." : "Delete"}
        </button>
      </div>
    </Modal>
  );
}