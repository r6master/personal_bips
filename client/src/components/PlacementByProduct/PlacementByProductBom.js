import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './PlacementByProduct.module.css';
import { Table, Input, Button, Icon } from 'antd';
import Highlighter from 'react-highlight-words';
import { fetchPlacementResultData, setSelectedItem, setLEDPlacements } from '../../actions';
import { getUnitKR } from '../../utils/getDataConvert';

const PlacementByProductBom = () => {
    const dispatch = useDispatch();
    const placement = useSelector(state => state.placement);
    let searchInput = useRef(null);
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    const [selectedRowKeys, setSelectedRowKeys] = useState([]);

    const onSelectChange = selectedRowKeys => {
        setSelectedRowKeys(selectedRowKeys);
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
            title: '소모품목코드',
            dataIndex: 'part_code',
            key: 'part_code',
            sorter: (a, b) => a.part_code.localeCompare(b.part_code),
            ...getColumnSearchProps('part_code'),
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
            sorter: (a, b) => {
                var va = a.led === null ? '' : '' + a,
                    vb = b.led === null ? '' : '' + b;

                return va > vb ? 1 : va === vb ? 0 : -1;
            },
            ...getColumnSearchProps('led'),
        },
        {
            title: '생산공정',
            dataIndex: 'process',
            key: 'process',
            sorter: (a, b) => {
                var va = a.process === null ? '' : '' + a,
                    vb = b.process === null ? '' : '' + b;

                return va > vb ? 1 : va === vb ? 0 : -1;
            },
            ...getColumnSearchProps('process'),
        },
        {
            title: '수량',
            dataIndex: 'quantity',
            key: 'quantity',
            render: d => {
                return getUnitKR(d);
            },
            sorter: (a, b) => a.quantity - b.quantity,
            ...getColumnSearchProps('quantity'),
        },
        {
            title: 'package',
            dataIndex: 'package',
            key: 'package',
            sorter: (a, b) => a.package.localeCompare(b.package),
            ...getColumnSearchProps('package'),
        },
        {
            title: 'kitting_index',
            dataIndex: 'kitting_index',
            key: 'kitting_index',
            sorter: (a, b) => {
                var va = a.kitting_index === null ? '' : '' + a.kitting_index,
                    vb = b.kitting_index === null ? '' : '' + b.kitting_index;

                return va > vb ? 1 : va === vb ? 0 : -1;
            },
            ...getColumnSearchProps('kitting_index'),
        },
        {
            title: 'kitting_rule',
            dataIndex: 'kitting_rule',
            key: 'kitting_rule',
            sorter: (a, b) => {
                var va = a.kitting_rule === null ? '' : '' + a.kitting_rule,
                    vb = b.kitting_rule === null ? '' : '' + b.kitting_rule;

                return va > vb ? 1 : va === vb ? 0 : -1;
            },
            ...getColumnSearchProps('kitting_rule'),
        },
        {
            title: 'vendor',
            dataIndex: 'vendor',
            key: 'vendor',
            sorter: (a, b) => a.vendor.localeCompare(b.vendor),
            ...getColumnSearchProps('vendor'),
        },
        {
            title: 'BOM 버전',
            dataIndex: 'version',
            key: 'version',
            sorter: (a, b) => a.version.localeCompare(b.version),
            ...getColumnSearchProps('version'),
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

    const parseBomAndProduct = textArray => {
        const result = textArray.map(text => {
            const [product_code, part_code] = text.split('||');
            return { product_code, part_code };
        });

        return result;
    };

    const handleClick = () => {
        if (selectedRowKeys.length === 0) return;

        //1. extract [{product_code}] info
        const bomInfo = parseBomAndProduct(selectedRowKeys);
        const bomProdList = bomInfo.map(bom => {
            return { product_code: bom.product_code };
        });

        //2. fetch sub tables
        bomProdList.forEach(elemant => {
            dispatch(fetchPlacementResultData(elemant.product_code));
            dispatch(setSelectedItem(elemant));
            let result = [];
            let obj = {};
            obj['bin'] = '0';
            obj['bin_coords'] = null;
            result.push(obj);
            dispatch(setLEDPlacements(result));
        });
    };

    return (
        <div>
            <div className={styles.TopLayout}>
                <div className={styles.title}>Product List</div>
                <Button onClick={handleClick} className={styles.OkButton} type="primary">
                    Select
                </Button>
            </div>

            <Table
                tableLayout="undefined"
                scroll={{ x: 2500 }}
                rowKey={({ product_code, part_code }) => `${product_code}||${part_code}`}
                rowSelection={rowSelection}
                columns={columns}
                dataSource={placement.bom}
            />
        </div>
    );
};

export default PlacementByProductBom;
