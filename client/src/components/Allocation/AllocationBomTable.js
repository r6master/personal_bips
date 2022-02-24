import React, { useEffect, useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import styles from './Allocation.module.css';
import { Table, Input, Button, Icon,} from 'antd';
import Highlighter from 'react-highlight-words';

const AllocationBomTable = () => {
    const allocation = useSelector(state => state.allocation);
    let searchInput = useRef(null);
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');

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
        record[dataIndex] !== null ? record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()) : '',
        onFilterDropdownVisibleChange: visible => {
            if (visible) {
                setTimeout(() => searchInput.select());
            }
        },
        render: text =>
            searchedColumn === dataIndex && text !== null  ? (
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

    const columns = [
        {
            title: '생산품목코드',
            dataIndex: 'product_code',
            key: 'product_code',
            sorter: (a, b) => a.product_code.localeCompare(b.product_code),
            ...getColumnSearchProps('product_code'),
        },
        {
            title: '생산품목명',
            dataIndex: 'product_name',
            key: 'product_name',
            sorter: (a, b) => a.product_name.localeCompare(b.product_name),
            ...getColumnSearchProps('product_name'),
        },
        {
            title: '소모품목명',
            dataIndex: 'part_name',
            key: 'part_name',
            sorter: (a, b) => a.part_name.localeCompare(b.part_name),
            ...getColumnSearchProps('part_name'),
        },
        {
            title: 'LED1',
            dataIndex: 'led',
            key: 'led',
            sorter: (a, b) => a.led.localeCompare(b.led),
            ...getColumnSearchProps('led'),
        },
        {
            title: '생산공정',
            dataIndex: 'process',
            key: 'process',
            sorter: (a, b) => a.process.localeCompare(b.process),
            ...getColumnSearchProps('process'),
        },
        {
            title: 'BOM 버전',
            dataIndex: 'version',
            key: 'version',
            sorter: (a, b) => a.version.localeCompare(b.version),
            ...getColumnSearchProps('version'),
        }
    ];

    const handleSearch = (selectedKeys, confirm, dataIndex) => {
        confirm();
        setSearchText(selectedKeys[0]);
        setSearchedColumn(dataIndex);
    };

    const handleReset = clearFilters => {
        clearFilters();
        setSearchText('');
    };

    useEffect(() => {
        // returned function will be called on component unmount
        return () => {};
    }, []);

    return (
        <div>
            <div className={styles.title}>BOM</div>
            <Table
            tableLayout='undefined'
                scroll={{ x: 1500 }}
                columns={columns}
                rowKey={({ product_code, part_code }) =>
                    `${product_code}||${part_code}`
                }
                dataSource={allocation.bom}
            />
        </div>
    );
};

export default AllocationBomTable;
