import { Modal } from 'antd';
import React from 'react';

function ConfirmModal(props) {
    const { title, visible, onConfirm, onCancel, content, confirmTarget } = props;

    return (
        <Modal
            title={title}
            visible={visible}
            onOk={confirmTarget ? () => onConfirm(confirmTarget) : onConfirm}
            onCancel={onCancel}
        >
            <div>{content}</div>
        </Modal>
    );
}

export default ConfirmModal;
