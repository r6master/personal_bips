import React, { useEffect, useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import styles from './Allocation.module.css';
import { Table, Input, Button, Icon } from 'antd';
import Highlighter from 'react-highlight-words';
import { getUnitKR } from '../../utils/getDataConvert';

const AllocationBinTable = () => {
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

    const columns = [
        {
            title: 'Bin 코드',
            dataIndex: 'bin_code',
            key: 'bin_code',
            sorter: (a, b) => a.bin_code.localeCompare(b.bin_code),
            ...getColumnSearchProps('bin_code'),
        },
        {
            title: '수량',
            dataIndex: 'quantity',
            key: 'quantity',
            sorter: (a, b) => a.quantity - b.quantity,
            ...getColumnSearchProps('quantity'),
            render: d => {
                return getUnitKR(d);
            },
        },
        {
            title: 'vendor',
            dataIndex: 'vendor',
            key: 'vendor',
            sorter: (a, b) => a.vendor.localeCompare(b.vendor),
            ...getColumnSearchProps('vendor'),
        },
        {
            title: 'package',
            dataIndex: 'package',
            key: 'package',
            sorter: (a, b) => a.package.localeCompare(b.package),
            ...getColumnSearchProps('package'),
        },
        {
            title: 'color',
            dataIndex: 'color',
            key: 'color',
            sorter: (a, b) => a.color.localeCompare(b.color),
            ...getColumnSearchProps('color'),
        },
        {
            title: 'flux',
            dataIndex: 'flux',
            key: 'flux',
            sorter: (a, b) => a.flux.localeCompare(b.flux),
            ...getColumnSearchProps('flux'),
        },
        {
            title: 'vf',
            dataIndex: 'vf',
            key: 'vf',
            sorter: (a, b) => a.vf.localeCompare(b.vf),
            ...getColumnSearchProps('vf'),
        },
        {
            title: 'kitting_rule',
            dataIndex: 'kitting_rule',
            key: 'kitting_rule',
            sorter: (a, b) => a.kitting_rule.localeCompare(b.kitting_rule),
            ...getColumnSearchProps('kitting_rule'),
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
            <div className={styles.title}>Bin 코드 합산수량</div>
            <Table
                tableLayout='undefined'
                scroll={{ x: 1200 }}
                columns={columns}
                rowKey='bin_code'
                dataSource={allocation.bin}
            />
        </div>
    );
};

export default AllocationBinTable;
