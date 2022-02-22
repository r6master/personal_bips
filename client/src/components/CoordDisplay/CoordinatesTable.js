import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Table, Input, Button, Icon } from 'antd';

function CoordinatesTable(props) {
    const displayData = useSelector(state => state.display);

    useEffect(() => {
        console.log('data', displayData);
    }, [displayData]);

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
            <Table columns={columns} dataSource={displayData.coordinates} />
        </div>
    );
}

export default CoordinatesTable;
