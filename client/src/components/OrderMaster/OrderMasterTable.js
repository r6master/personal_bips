import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './OrderMaster.module.css';
import { Table, Input, Button, Icon, Popconfirm, notification, Modal } from 'antd';
import Highlighter from 'react-highlight-words';
import axios from 'axios';
import { fetchOrderMasterData } from '../../actions';
import { getLocalDateTime, getUnitKR } from '../../utils/getDataConvert';

const OrderMasterTable = props => {
    const dispatch = useDispatch();
    const order_master = useSelector(state => state.order_master);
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

    const onClickDetailView = async record => {
        const request = await axios.get(
            '/api/order_master_result?status=' +
                record.status +
                '&order_number=' +
                record.order_number +
                '&product_code=' +
                record.product_code,
        );

        if (request.data.isSuccess) {
            let aTotal = 0;
            let sTotal = 0;
            for (var i = 0; i < request.data.rows.length; i++) {
                if (request.data.rows[i].quantity !== null)
                    aTotal += parseInt(request.data.rows[i].quantity);

                sTotal +=
                    parseInt(request.data.rows[i].quantity) +
                    parseInt(request.data.rows[i].spare_quantity);
            }
            aTotal = getUnitKR(aTotal);
            sTotal = getUnitKR(sTotal);

            if (request.data.status === '할당') {
                request.data.rows.forEach(element => {
                    element.quantity = element.quantity.toLocaleString('ko-KR');
                    element.spare_quantity = element.spare_quantity.toLocaleString('ko-KR');
                    element.quantity_total = element.quantity_total.toLocaleString('ko-KR');
                });
            }

            Modal.info({
                title: request.data.status + '상세보기',
                width: '1000px',
                height: '1000px',
                content:
                    request.data.status === '할당' ? (
                        <div>
                            <Table
                                tableLayout="undefined"
                                scroll={{ x: 2500 }}
                                columns={allocationColumns}
                                dataSource={request.data.rows}
                                footer={() => (
                                    <div>
                                        총 할당수량: {aTotal}
                                        <br />총 추가수량: {sTotal}
                                    </div>
                                )}
                            />
                        </div>
                    ) : (
                        <div>
                            <Table
                                scroll={{ x: 300, y: 300 }}
                                columns={placementColumns}
                                dataSource={request.data.rows}
                            />
                        </div>
                    ),
                onOk() {},
            });
        } else {
            return notification.error({
                message: request.data.message,
            });
        }
    };

    const onClickDelete = async record => {
        const request = await axios.delete('/api/order_master', {
            data: {
                status: record.status,
                order_number: record.order_number,
                product_code: record.product_code,
            },
        });

        if (request.data.isSuccess) {
            dispatch(fetchOrderMasterData(props.status));
            return notification.success({
                message: 'Success',
                description: request.data.message,
            });
        } else {
            return notification.error({
                message: request.data.message,
            });
        }
    };

    const columns = [
        {
            title: '일자-NO.',
            dataIndex: 'date_code',
            key: 'date_code',
            ...getColumnSearchProps('date_code'),
            sorter: (a, b) => a.date_code.localeCompare(b.date_code),
        },
        {
            title: 'P/O NO.',
            dataIndex: 'order_number',
            key: 'order_number',
            ...getColumnSearchProps('order_number'),
            sorter: (a, b) => a.order_number.localeCompare(b.order_number),
        },
        {
            title: '생산품목코드',
            dataIndex: 'product_code',
            key: 'product_code',
            sorter: (a, b) => a.product_code.localeCompare(b.product_code),
            ...getColumnSearchProps('product_code'),
        },
        {
            title: '프로젝트명',
            dataIndex: 'project_code',
            key: 'project_code',
            sorter: (a, b) => a.project_code.localeCompare(b.project_code),
            ...getColumnSearchProps('project_code'),
        },
        {
            title: '품목명',
            dataIndex: 'product_name',
            key: 'product_name',
            sorter: (a, b) => a.product_name.localeCompare(b.product_name),
            ...getColumnSearchProps('product_name'),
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
            title: '생산공정명',
            dataIndex: 'process',
            key: 'process',
            sorter: (a, b) => a.process.localeCompare(b.process),
            ...getColumnSearchProps('process'),
        },
        {
            title: 'package',
            dataIndex: 'package',
            key: 'package',
            sorter: (a, b) => a.package !== null && a.package.localeCompare(b.package),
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
        {
            title: 'status',
            dataIndex: 'status',
            key: 'status',
            sorter: (a, b) => a.status.localeCompare(b.status),
            ...getColumnSearchProps('status'),
        },
        {
            title: 'Action',
            key: 'operation',
            fixed: 'right',
            width: '150px',
            render: (text, record) => {
                if (record.status !== '신규') {
                    return (
                        <div>
                            <a onClick={() => onClickDetailView(record)}>view detail</a>
                            <br />
                            <Popconfirm
                                title="Sure to delete?"
                                onConfirm={() => onClickDelete(record)}
                            >
                                <a className={styles.deleteButton}>order cancel</a>
                            </Popconfirm>
                        </div>
                    );
                }
            },
        },
    ];
    const allocationColumns = [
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
            footer: data => {
                return <div>Summary: {data.reduce((sum, record) => sum + record.quantity, 0)}</div>;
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
    const placementColumns = [
        {
            title: 'bin별 수량',
            dataIndex: 'quantity',
            key: 'quantity',
            sorter: (a, b) => a.quantity.localeCompare(b.quantity),
            ...getColumnSearchProps('quantity'),
            render: d => {
                return getUnitKR(d);
            },
        },
        {
            title: 'result',
            dataIndex: 'results',
            key: 'results',
            sorter: (a, b) => a.results.localeCompare(b.results),
            ...getColumnSearchProps('results'),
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
        // returned function will be called on component unmount
        return () => {};
    }, []);

    return (
        <div>
            <Table
                tableLayout="undefined"
                scroll={{ x: 2100 }}
                columns={columns}
                rowKey={({ date_code, order_number, product_code, part_code }) => `${date_code}||${order_number}||${product_code}||${part_code}`}
                dataSource={order_master.order_master}
            />
        </div>
    );
};

export default OrderMasterTable;
