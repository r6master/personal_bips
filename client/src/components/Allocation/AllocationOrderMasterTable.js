import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './Allocation.module.css';
import { Table, Input, Button, Icon } from 'antd';
import Highlighter from 'react-highlight-words';
import {
    fetchAllocationBomData,
    fetchAllocationBinData,
    fetchAllocationStockData,
} from '../../actions';
import { getLocalDateTime, getUnitKR } from '../../utils/getDataConvert';

const AllocationOrderMasterTable = props => {
    const dispatch = useDispatch();
    const allocation = useSelector(state => state.allocation);
    let searchInput = useRef(null);
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    const [selectedRowKeys, setSelectedRowKeys] = useState([]);

    useEffect(() => {
        setSelectedRowKeys([]);
    }, [allocation.order_master]);

    const onSelectChange = selectedRowKeys => {
        setSelectedRowKeys(selectedRowKeys);
    };

    const rowSelection = {
        selectedRowKeys,
        onChange: onSelectChange,
    };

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
            title: '생산품목코드',
            dataIndex: 'product_code',
            key: 'product_code',
            sorter: (a, b) => a.product_code.localeCompare(b.product_code),
            ...getColumnSearchProps('product_code'),
        },
        {
            title: '품목명',
            dataIndex: 'product_name',
            key: 'product_name',
            sorter: (a, b) => a.product_name.localeCompare(b.product_name),
            ...getColumnSearchProps('product_name'),
        },
        {
            title: '일자-NO.',
            dataIndex: 'date_code',
            key: 'date_code',
            sorter: (a, b) => a.date_code.localeCompare(b.date_code),
            ...getColumnSearchProps('date_code'),
        },
        {
            title: 'P/O NO.',
            dataIndex: 'order_number',
            key: 'order_number',
            sorter: (a, b) => a.order_number.localeCompare(b.order_number),
            ...getColumnSearchProps('order_number'),
        },
        {
            title: '프로젝트명',
            dataIndex: 'project_code',
            key: 'project_code',
            sorter: (a, b) => a.project_code.localeCompare(b.project_code),
            ...getColumnSearchProps('project_code'),
        },
        {
            title: '수량',
            dataIndex: 'quantity_order',
            key: 'quantity_order',
            sorter: (a, b) => a.quantity_order - b.quantity_order,
            ...getColumnSearchProps('quantity_order'),
            render: d => {
                return getUnitKR(d);
            },
        },
        {
            title: '납기일자',
            dataIndex: 'date_deadline',
            key: 'date_deadline',
            sorter: (a, b) => a.date_deadline.localeCompare(b.date_deadline),
            ...getColumnSearchProps('date_deadline'),
            render: d => {
                return getLocalDateTime(d, 0);
            },
        },
        {
            title: 'package',
            dataIndex: 'package',
            key: 'package',
            sorter: (a, b) => a.package.localeCompare(b.package),
            ...getColumnSearchProps('package'),
        },
        {
            title: 'per_qty',
            dataIndex: 'quantity_bom',
            key: 'quantity_bom',
            sorter: (a, b) => a.quantity_bom - b.quantity_bom,
            ...getColumnSearchProps('quantity_bom'),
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

    const parseOrderAndProduct = textArray => {
        const result = textArray.map(text => {
            const [date_code, order_number, product_code, part_code] = text.split('||');
            return { date_code, order_number, product_code, part_code };
        });

        return result;
    };

    const handleClick = () => {
        if (selectedRowKeys.length === 0) return;

        //1. extract [{order_number, product_code}] info
        const orderInfo = parseOrderAndProduct(selectedRowKeys);
        // const orderProdList = orderInfo.map(order => {
        //     return { order_number: order.order_number, product_code: order.product_code };
        // });

        //2. extract [part_code] info from master data
        // const partCodeList = removeDuplicatedCode(orderInfo);

        //3. extract [package] info from master data
        // const orderPackage = removeDuplicatedPackage(orderInfo);

        //4. update selected order info
        props.handleSelectedOrder(orderInfo);

        //5. fetch sub tables
        dispatch(fetchAllocationBomData(JSON.stringify(orderInfo)));
        dispatch(fetchAllocationBinData(JSON.stringify(orderInfo.map(data=>data.part_code))));
        dispatch(fetchAllocationStockData(JSON.stringify(orderInfo.map(data=>data.part_code))));
    };

    return (
        <div>
            <div className={styles.TopLayout}>
                <div className={styles.title}>Order List</div>
                <Button onClick={handleClick} className={styles.OkButton} type="primary">
                    Select
                </Button>
            </div>

            <Table
                tableLayout="undefined"
                scroll={{ x: 2000 }}
                rowKey={({ date_code, order_number, product_code, part_code }) =>
                    `${date_code}||${order_number}||${product_code}||${part_code}`
                }
                rowSelection={rowSelection}
                columns={columns}
                dataSource={allocation.order_master}
            />
        </div>
    );
};

export default AllocationOrderMasterTable;
