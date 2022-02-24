import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Table, Input, Button, Icon } from 'antd';
import { resetCoordinates, fetchCoordinates, resetSelectedProduct } from '../../actions';

function CoordinatesTable(props) {
    const dispatch = useDispatch();
    const displayData = useSelector(state => state.display);
    const product = useSelector(state => state.product);

    useEffect(() => {
        if (product.selected_product) {
            dispatch(fetchCoordinates(product.selected_product));
        }
    }, [product.selected_product]);

    const columns = [
        {
            title: 'Slot.',
            dataIndex: 'slot_name',
            key: 'slot_name',
            sorter: (a, b) => a.slot_name.localeCompare(b.slot_name),
            // ...getColumnSearchProps('slot_name'),
        },
        {
            title: 'X.',
            dataIndex: 'x',
            key: 'x',
            sorter: (a, b) => a.x.localeCompare(b.x),
            // ...getColumnSearchProps('x'),
        },
        {
            title: 'Y.',
            dataIndex: 'y',
            key: 'y',
            sorter: (a, b) => a.y.localeCompare(b.y),
            // ...getColumnSearchProps('y'),
        },
    ];

    return (
        <div
            style={{
                width: '800px',
            }}
        >
            <Table
                columns={columns}
                dataSource={product.selected_product ? displayData.coordinates : null}
                rowKey={({ slot_name }) => `${slot_name}`}
            />
        </div>
    );
}

export default CoordinatesTable;
