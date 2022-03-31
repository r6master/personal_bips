import { Table, Input, Button, Icon } from 'antd';
import React, { useRef, useState, useEffect } from 'react';
import Highlighter from 'react-highlight-words';
import { useDispatch, useSelector } from 'react-redux';
import {
    resetCoordinates,
    resetSelectedProduct,
    fetchProductList,
    selectProduct,
    resetPlacementResultData,
    fetchPlacementResultData,
    setLEDPlacements,
    resetBinList,
    resetResult,
} from '../../actions';

function ProductListTable(props) {
    const dispatch = useDispatch();
    const productData = useSelector(state => state.product);
    let searchInput = useRef(null);

    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    const [selectedRowKeys, setSelectedRowKeys] = useState([]);

    useEffect(() => {
        dispatch(fetchProductList());

        return () => {
            dispatch(resetCoordinates());
            dispatch(resetSelectedProduct());
            dispatch(resetPlacementResultData());
        };
    }, [dispatch]);

    const onSelectChange = selectedRowKeys => {
        setSelectedRowKeys(selectedRowKeys);
        dispatch(selectProduct(selectedRowKeys[0]));
        initLEDPlacement(selectedRowKeys[0]);
        dispatch(resetResult());
        dispatch(resetBinList());
    };

    const initLEDPlacement = productCode => {
        dispatch(fetchPlacementResultData(productCode));
        let result = [];
        let obj = {};
        obj['bin'] = '0';
        obj['bin_coords'] = 'null';
        result.push(obj);
        dispatch(setLEDPlacements(result));
    };

    const rowSelection = {
        type: 'radio',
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
            title: '생산품목명',
            dataIndex: 'product_name',
            key: 'product_name',
            width: '55%',
            sorter: (a, b) => a.product_name.localeCompare(b.product_name),
            ...getColumnSearchProps('product_name'),
        },
        {
            title: '생산품목코드',
            dataIndex: 'product_code',
            key: 'product_code',
            width: '55%',
            sorter: (a, b) => a.product_code.localeCompare(b.product_code),
            ...getColumnSearchProps('product_code'),
        },
        {
            title: 'Slots',
            dataIndex: 'count',
            key: 'count',
            width: '30%',
            sorter: (a, b) => a.count.localeCompare(b.count),
            ...getColumnSearchProps('count'),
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
                // height: '500px',
            }}
        >
            <Table
                size="middle"
                tableLayout="undefined"
                pagination={{ pageSize: 5 }}
                rowKey={({ product_code }) => `${product_code}`}
                rowSelection={rowSelection}
                columns={columns}
                dataSource={productData.product_list}
            />
        </div>
    );
}

export default ProductListTable;
