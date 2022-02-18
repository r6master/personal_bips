import React, { useEffect, useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import styles from './Placement.module.css';
import { Table, Input, Button, Icon } from 'antd';
import Highlighter from 'react-highlight-words';
import { getUnitKR } from '../../utils/getDataConvert';

const PlacementAllocationResult = () => {
    const placement = useSelector(state => state.placement);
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

    const columns = [
        {
            title: '품목코드',
            dataIndex: 'part_code',
            key: 'part_code',
            sorter: (a, b) => a.part_code.localeCompare(b.part_code),
            ...getColumnSearchProps('part_code'),
        },
        {
            title: '품목명',
            dataIndex: 'part_name',
            key: 'part_name',
            sorter: (a, b) => a.part_name.localeCompare(b.part_name),
            ...getColumnSearchProps('part_name'),
        },
        {
            title: '창고',
            dataIndex: 'warehouse_code',
            key: 'warehouse_code',
            sorter: (a, b) => a.warehouse_code.localeCompare(b.warehouse_code),
            ...getColumnSearchProps('warehouse_code'),
        },
        {
            title: '창고명',
            dataIndex: 'warehouse_name',
            key: 'warehouse_name',
            sorter: (a, b) => a.warehouse_name.localeCompare(b.warehouse_name),
            ...getColumnSearchProps('warehouse_name'),
        },
        {
            title: 'Bin 코드',
            dataIndex: 'bin_code',
            key: 'bin_code',
            sorter: (a, b) => a.bin_code.localeCompare(b.bin_code),
            ...getColumnSearchProps('bin_code'),
        },
        {
            title: '할당수량',
            dataIndex: 'quantity',
            key: 'quantity',
            sorter: (a, b) => a.quantity - b.quantity,
            ...getColumnSearchProps('quantity'),
            render: d => {
                return getUnitKR(d);
            },
        },
        {
            title: '추가생산수량',
            dataIndex: 'spare_quantity',
            key: 'spare_quantity',
            sorter: (a, b) => a.spare_quantity - b.spare_quantity,
            ...getColumnSearchProps('spare_quantity'),
            render: d => {
                return getUnitKR(d);
            },
        },
        {
            title: '총수량',
            dataIndex: 'quantity_total',
            key: 'quantity_total',
            sorter: (a, b) => a.quantity_total - b.quantity_total,
            ...getColumnSearchProps('quantity_total'),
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
            title: '16_t',
            dataIndex: 'kitting_index',
            key: 'kitting_index',
            sorter: (a, b) => a.kitting_index.localeCompare(b.kitting_index),
            ...getColumnSearchProps('kitting_index'),
        },
        {
            title: 'kitting_rule',
            dataIndex: 'kitting_rule',
            key: 'kitting_rule',
            sorter: (a, b) => a.kitting_rule.localeCompare(b.kitting_rule),
            ...getColumnSearchProps('kitting_rule'),
        },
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
        return () => {};
    }, []);

    return (
        <div>
            <div className={styles.title}>자재할당결과</div>
            <Table
                tableLayout="undefined"
                scroll={{ x: 2300 }}
                columns={columns}
                rowKey={({ part_code, warehouse_code, bin_code }) =>
                    `${part_code}||${warehouse_code} || ${bin_code}`
                }
                dataSource={placement.allocation_result}
                footer={() => {
                    let aTotal = 0;
                    let sTotal = 0;
                    for (var i = 0; i < placement.allocation_result.length; i++) {
                        if (placement.allocation_result[i].quantity !== null)
                            aTotal += parseInt(placement.allocation_result[i].quantity);

                        sTotal +=
                            parseInt(placement.allocation_result[i].quantity) +
                            parseInt(placement.allocation_result[i].spare_quantity);
                    }
                    return (
                        <div>
                            총 할당수량: {getUnitKR(aTotal)}
                            <br />총 추가수량: {getUnitKR(sTotal)}
                        </div>
                    );
                }}
            />
        </div>
    );
};

export default PlacementAllocationResult;
