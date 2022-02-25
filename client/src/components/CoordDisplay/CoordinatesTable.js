import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Table, Input, Button, Icon } from 'antd';
import Highlighter from 'react-highlight-words';
import { fetchCoordinates } from '../../actions';

function CoordinatesTable(props) {
    const dispatch = useDispatch();
    let searchInput = useRef(null);
    const displayData = useSelector(state => state.display);
    const product = useSelector(state => state.product);
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    // const [selectedRowKeys, setSelectedRowKeys] = useState([]);

    useEffect(() => {
        if (product.selected_product) {
            dispatch(fetchCoordinates(product.selected_product));
        }
    }, [product.selected_product]);

    const getColumnSearchProps = dataIndex => ({
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
            <div style={{ padding: 8 }}>
                <Input
                    ref={node => {
                        searchInput = node;
                    }}
                    placeholder={`Search ${dataIndex}`}
                    value={selectedKeys[0]}
                    onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
                    style={{ width: 188, marginBottom: 8, display: 'block' }}
                />
                <Button
                    type="primary"
                    onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
                    icon="search"
                    size="small"
                    style={{ width: 90, marginRight: 8 }}
                >
                    Search
                </Button>
                <Button
                    onClick={() => handleReset(clearFilters)}
                    size="small"
                    style={{ width: 90 }}
                >
                    Reset
                </Button>
            </div>
        ),
        filterIcon: filtered => (
            <Icon type="search" style={{ color: filtered ? '#1890ff' : undefined }} />
        ),
        onFilter: (value, record) =>
            record[dataIndex] !== null
                ? record[dataIndex].toString().toLowerCase().includes(value.toLowerCase())
                : '',
        onFilterDropdownVisibleChange: visible => {
            if (visible) {
                setTimeout(() => searchInput.select());
            }
        },
        render: text =>
            searchedColumn === dataIndex && text !== null ? (
                <Highlighter
                    highlightStyle={{ backgroundColor: '#ffc069', padding: 0 }}
                    searchWords={[searchText]}
                    autoEscape
                    textToHighlight={text.toString()}
                />
            ) : (
                text
            ),
    });

    const handleSearch = (selectedKeys, confirm, dataIndex) => {
        confirm();
        setSearchText(selectedKeys[0]);
        setSearchedColumn(dataIndex);
    };

    const handleReset = clearFilters => {
        clearFilters();
        setSearchText('');
    };

    const columns = [
        {
            title: 'Slot.',
            dataIndex: 'slot_name',
            key: 'slot_name',
            width: '20%',
            sorter: (a, b) => a.slot_name.localeCompare(b.slot_name),
            ...getColumnSearchProps('slot_name'),
        },
        {
            title: 'X.',
            dataIndex: 'x',
            key: 'x',
            width: '35%',
            sorter: (a, b) => a.x.localeCompare(b.x),
            // ...getColumnSearchProps('x'),
        },
        {
            title: 'Y.',
            dataIndex: 'y',
            key: 'y',
            width: '35%',
            sorter: (a, b) => a.y.localeCompare(b.y),
            // ...getColumnSearchProps('y'),
        },
    ];

    return (
        <div
            style={{
                width: '500px',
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
