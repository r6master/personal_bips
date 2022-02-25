import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from '../PlacementByProduct.module.css';
import { Table, Button } from 'antd';
import { AiTwotoneDelete } from 'react-icons/ai';

import axios from 'axios';
import { fetchPlacementResultData, setBinList, setResultCoord } from '../../../actions';
import { useEffect } from 'react';

const BinQuantityHistory = () => {
    const dispatch = useDispatch();
    const placement = useSelector(state => state.placement);
    const product = useSelector(state => state.product);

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
        const deletePlacement = await axios.delete('/api/placement', {
            data: {
                placement_id,
            },
        });

        if (deletePlacement.data === 'success') {
            dispatch(fetchPlacementResultData(product.selected_product));
        }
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
                // return <Button shape="circle" icon="DeleteTwoTone" />;
                return (
                    <Button type="link" onClick={() => handleDelete(record)}>
                        <AiTwotoneDelete size="1rem" />
                    </Button>
                );
            },
        },
    ];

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
                size="middle"
                columns={columns}
                rowKey="bin_list"
                // rowKey={({ id }) => `${id}`}
                dataSource={product.selected_product ? placement.placement_result : null}
            />
        </div>
    );
};

export default BinQuantityHistory;
