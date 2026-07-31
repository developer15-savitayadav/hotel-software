import Modal from './Modal';
import Button from './Button';

export default function ConfirmDialog({ show, onClose, onConfirm, title, message, confirmText = 'Confirm', cancelText = 'Cancel', danger = false }) {
    return (
        <Modal show={show} onClose={onClose} title={title} maxWidth="sm">
            <p className="text-sm text-gray-600">{message}</p>
            <div className="mt-6 flex justify-end gap-3">
                <Button variant="secondary" onClick={onClose}>{cancelText}</Button>
                <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm}>{confirmText}</Button>
            </div>
        </Modal>
    );
}
