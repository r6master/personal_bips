import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './PlacementByProduct.module.css';
import { Table, Input, Button, Icon } from 'antd';
import Highlighter from 'react-highlight-words';
import axios from 'axios';
import { fetchPlacementResultData, setResultCoord } from '../../actions';
import { useEffect } from 'react';

const BinQuantityHistory = () => {
    const dispatch = useDispatch();
    const placement = useSelector(state => state.placement);
    const product = useSelector(state => state.product);
    let searchInput = useRef(null);
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');

    useEffect(() => {
        dispatch(fetchPlacementResultData(product.selected_product));
    }, [product.selected_product]);

    const rowSelection = {
        type: 'radio',
        onChange: async (selectedRowKeys, selectedRows) => {
            selectedRowKeys.shift();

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
            title: 'Bin 별 수량',
            dataIndex: 'bin_list',
            key: 'bin_list',
            width: '150px',
            align: 'center',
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
                columns={columns}
                rowKey="bin_list"
                dataSource={product.selected_product ? placement.placement_result : null}
            />
        </div>
    );
};

export default BinQuantityHistory;
