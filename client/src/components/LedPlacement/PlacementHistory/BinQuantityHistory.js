import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from '../LedPlacement.module.css';
import { Table, Button } from 'antd';
import { AiTwotoneDelete } from 'react-icons/ai';

import axios from 'axios';
import { fetchPlacementResultData, setBinList, setResultCoord } from '../../../actions';
import { useEffect } from 'react';
import ConfirmModal from '../../Common/ConfirmModal';
import { useState } from 'react';

const BinQuantityHistory = () => {
    const dispatch = useDispatch();
    const placement = useSelector(state => state.placement);
    const product = useSelector(state => state.product);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [placementId, setPlacementId] = useState('');
    const [options, setOptions] = useState([]);

    useEffect(() => {
        dispatch(fetchPlacementResultData(product.selected_product));
    }, [product.selected_product]);

    const rowSelection = {
        type: 'radio',
        onChange: async (selectedRowKeys, selectedRows) => {
            selectedRowKeys.shift();
            dispatch(setBinList(selectedRows[0].bin_list));
            const request = await axios.get(
                '/api/placement_detail?placement_id=' + selectedRows[0].id,
            );
            const { data } = request;

            dispatch(
                setResultCoord(
                    data.sort((a, b) => {
                        return a.quntity - b.quntity;
                    }),
                ),
            );
        },
    };

    const handleDelete = async placement_id => {
        setPlacementId(placement_id);
        setIsModalOpen(true);

        // const deletePlacement = await axios.delete('/api/placement', {
        //     data: {
        //         placement_id,
        //     },
        // });

        // if (deletePlacement.data === 'success') {
        //     dispatch(fetchPlacementResultData(product.selected_product));
        // }
    };

    const onDeleteConfirm = async placementId => {
        const deletePlacement = await axios.delete('/api/placement', {
            data: {
                placement_id: placementId,
                // placement_id,
            },
        });

        if (deletePlacement.data === 'success') {
            dispatch(fetchPlacementResultData(product.selected_product));
            onCancel();
        }
    };

    const onCancel = () => {
        setIsModalOpen(false);
    };

    const columns = [
        {
            title: 'Bin 별 수량',
            dataIndex: 'bin_list',
            key: 'bin_list',
            width: '100px',
            align: 'center',
        },
        {
            title: '',
            dataIndex: 'id',
            key: 'id',
            width: '50px',
            align: 'center',
            render: record => {
                return (
                    <Button type="link" onClick={() => handleDelete(record)}>
                        <AiTwotoneDelete size="1rem" />
                    </Button>
                );
            },
        },
    ];

    const deleteModalContent = <span>Are you sure you want delete this item?</span>;

    return (
        <div
            style={{
                width: '400px',
                height: '300px',
            }}
        >
            <div className={styles.TopLayout}>
                <div className={styles.title}>Bin별 수량</div>
            </div>

            <Table
                rowSelection={rowSelection}
                pagination={{ pageSize: 5 }}
                size="middle"
                columns={columns}
                rowKey="id"
                dataSource={product.selected_product ? placement.placement_result : null}
            />
            <ConfirmModal
                title={'Delete'}
                content={deleteModalContent}
                visible={isModalOpen}
                onConfirm={onDeleteConfirm}
                onCancel={onCancel}
                confirmTarget={placementId}
            />
        </div>
    );
};

export default BinQuantityHistory;
