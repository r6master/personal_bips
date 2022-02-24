import React from 'react';
import { notification, Table, Input, Button, Icon, Form } from 'antd';
import Highlighter from 'react-highlight-words';
import { connect } from 'react-redux';
import styles from './Allocation.module.css';
import {
    changeAllocationStockData,
    fetchAllocationOrderMasterData,
    resetAllocationBinData,
    resetAllocationBomData,
    resetAllocationStockData,
} from '../../actions';
import axios from 'axios';
import { getUnitKR } from '../../utils/getDataConvert';
import AIColorPredictionModal from '../Modals/AIColorPredictionModal';

const EditableContext = React.createContext();

const EditableRow = ({ form, index, ...props }) => (
    <EditableContext.Provider value={form}>
        <tr {...props} />
    </EditableContext.Provider>
);

const EditableFormRow = Form.create()(EditableRow);

class EditableCell extends React.Component {
    state = {
        editing: false,
    };

    toggleEdit = () => {
        const editing = !this.state.editing;
        this.setState({ editing }, () => {
            if (editing) {
                this.input.focus();
            }
        });
    };

    save = e => {
        const { record, handleSave } = this.props;
        this.form.validateFields((error, values) => {
            if (error && error[e.currentTarget.id]) {
                return;
            }

            if (values.quantity_allocation.includes('.')) {
                notification.error({
                    message: '정수만 입력가능합니다.',
                });
                this.toggleEdit();
                return;
            }

            if (values.quantity_allocation.includes(','))
                values.quantity_allocation = values.quantity_allocation.replace(',', '');

            if (!isFinite(values.quantity_allocation)) {
                notification.error({
                    message: '숫자가 아닌 값은 입력할 수 없습니다.',
                });
                this.toggleEdit();
                return;
            }

            this.toggleEdit();
            handleSave({ ...record, ...values });
        });
    };

    renderCell = form => {
        this.form = form;
        const { children, dataIndex, record } = this.props;
        const { editing } = this.state;
        return editing ? (
            <Form.Item style={{ margin: 0 }}>
                {form.getFieldDecorator(dataIndex, {
                    initialValue: record[dataIndex],
                })(
                    <Input
                        ref={node => (this.input = node)}
                        onPressEnter={this.save}
                        onBlur={this.save}
                    />,
                )}
            </Form.Item>
        ) : (
            <div
                className="editable-cell-value-wrap"
                style={{ paddingRight: 24 }}
                onClick={this.toggleEdit}
            >
                {getUnitKR(children[2])}
            </div>
        );
    };

    render() {
        const { editable, dataIndex, title, record, index, handleSave, children, ...restProps } =
            this.props;
        return (
            <td {...restProps}>
                {editable ? (
                    <EditableContext.Consumer>{this.renderCell}</EditableContext.Consumer>
                ) : (
                    children
                )}
            </td>
        );
    }
}

class EditableTable extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            searchText: '',
            searchedColumn: '',
            editRows: [],
            loading: false,
            isAIVisible: false,
        };

        this.columns = [
            {
                title: '품목코드',
                dataIndex: 'part_code',
                key: 'part_code',
                sorter: (a, b) => a.part_code.localeCompare(b.part_code),
                ...this.getColumnSearchProps('part_code'),
            },
            {
                title: '품목명',
                dataIndex: 'part_name',
                key: 'part_name',
                sorter: (a, b) => a.part_name.localeCompare(b.part_name),
                ...this.getColumnSearchProps('part_name'),
            },
            {
                title: '창고',
                dataIndex: 'warehouse_code',
                key: 'warehouse_code',
                sorter: (a, b) => a.warehouse_code.localeCompare(b.warehouse_code),
                ...this.getColumnSearchProps('warehouse_code'),
            },
            {
                title: '창고명',
                dataIndex: 'warehouse_name',
                key: 'warehouse_name',
                sorter: (a, b) => a.warehouse_name.localeCompare(b.warehouse_name),
                ...this.getColumnSearchProps('warehouse_name'),
            },
            {
                title: 'Bin 코드',
                dataIndex: 'bin_code',
                key: 'bin_code',
                sorter: (a, b) => a.bin_code.localeCompare(b.bin_code),
                ...this.getColumnSearchProps('bin_code'),
            },
            {
                title: '수량',
                dataIndex: 'quantity',
                key: 'quantity',
                sorter: (a, b) => a.quantity - b.quantity,
                ...this.getColumnSearchProps('quantity'),
                render: d => {
                    return getUnitKR(d);
                },
            },
            {
                title: () => {
                    var total = 0;
                    for (var i = 0; i < this.props.allocation.stock.length; i++) {
                        if (this.props.allocation.stock[i].quantity_allocation !== null)
                            total += parseInt(this.props.allocation.stock[i].quantity_allocation);
                    }
                    return (
                        <div>
                            할당수량 <br /> 총수량: {getUnitKR(total)}
                        </div>
                    );
                },
                dataIndex: 'quantity_allocation',
                key: 'quantity_allocation',
                render: d => {
                    return getUnitKR(d);
                },
                sorter: (a, b) => a.quantity_allocation - b.quantity_allocation,
                ...this.getColumnSearchProps('quantity_allocation'),
                editable: true,
            },
            {
                title: () => {
                    var total = 0;
                    for (var i = 0; i < this.props.allocation.stock.length; i++) {
                        if (this.props.allocation.stock[i].quantity_allocation !== null)
                            total +=
                                parseInt(this.props.allocation.stock[i].quantity_allocation) +
                                this.props.allocation.stock[i].quantity_spare;
                    }
                    return (
                        <div>
                            추가생산수량 <br /> 총수량: {getUnitKR(total)}
                        </div>
                    );
                },
                dataIndex: 'quantity_spare',
                key: 'quantity_spare',
                render: d => {
                    return getUnitKR(d);
                },
                sorter: (a, b) => a.quantity_spare - b.quantity_spare,
                ...this.getColumnSearchProps('quantity_spare'),
            },
            {
                title: 'vendor',
                dataIndex: 'vendor',
                key: 'vendor',
                sorter: (a, b) => a.vendor.localeCompare(b.vendor),
                ...this.getColumnSearchProps('vendor'),
            },
            {
                title: 'package',
                dataIndex: 'package',
                key: 'package',
                sorter: (a, b) => a.package.localeCompare(b.package),
                ...this.getColumnSearchProps('package'),
            },
            {
                title: 'color',
                dataIndex: 'color',
                key: 'color',
                sorter: (a, b) => a.color.localeCompare(b.color),
                ...this.getColumnSearchProps('color'),
            },
            {
                title: 'flux',
                dataIndex: 'flux',
                key: 'flux',
                sorter: (a, b) => a.flux.localeCompare(b.flux),
                ...this.getColumnSearchProps('flux'),
            },
            {
                title: 'vf',
                dataIndex: 'vf',
                key: 'vf',
                sorter: (a, b) => a.vf.localeCompare(b.vf),
                ...this.getColumnSearchProps('vf'),
            },
            {
                title: '16_t',
                dataIndex: 'kitting_index',
                key: 'kitting_index',
                sorter: (a, b) => a.kitting_index.localeCompare(b.kitting_index),
                ...this.getColumnSearchProps('kitting_index'),
            },
            {
                title: 'kitting_rule',
                dataIndex: 'kitting_rule',
                key: 'kitting_rule',
                sorter: (a, b) => a.kitting_rule.localeCompare(b.kitting_rule),
                ...this.getColumnSearchProps('kitting_rule'),
            },
        ];
        this.handleClick = this.handleClick.bind(this);
        this.handleAIOnClose = this.handleAIOnClose.bind(this);
        this.handleAIOnOpen = this.handleAIOnOpen.bind(this);
    }

    handleAIOnClose = () => {
        this.setState({ isAIVisible: false });
    };

    handleAIOnOpen = () => {
        if (this.props.allocation.bom.length === 0) {
            notification.error({
                message: 'Please select one or more orders',
            });
            return;
        }

        this.setState({ isAIVisible: true });
    };

    getColumnSearchProps = dataIndex => ({
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
            <div style={{ padding: 8 }}>
                <Input
                    ref={node => {
                        this.searchInput = node;
                    }}
                    placeholder={`Search ${dataIndex}`}
                    value={selectedKeys[0]}
                    onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => this.handleSearch(selectedKeys, confirm, dataIndex)}
                    style={{ width: 188, marginBottom: 8, display: 'block' }}
                />
                <Button
                    type="primary"
                    onClick={() => this.handleSearch(selectedKeys, confirm, dataIndex)}
                    icon="search"
                    size="small"
                    style={{ width: 90, marginRight: 8 }}
                >
                    Search
                </Button>
                <Button
                    onClick={() => this.handleReset(clearFilters)}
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
                setTimeout(() => this.searchInput.select());
            }
        },
        render: text =>
            this.state.searchedColumn === dataIndex && text !== null ? (
                <Highlighter
                    highlightStyle={{ backgroundColor: '#ffc069', padding: 0 }}
                    searchWords={[this.state.searchText]}
                    autoEscape
                    textToHighlight={text.toString()}
                />
            ) : (
                text
            ),
    });
    handleSearch = (selectedKeys, confirm, dataIndex) => {
        confirm();
        this.setState({
            searchText: selectedKeys[0],
            searchedColumn: dataIndex,
        });
    };
    handleReset = clearFilters => {
        clearFilters();
        this.setState({ searchText: '' });
    };

    handleSave = row => {
        let result = this.state.editRows;
        const data = this.state.editRows.filter(
            element =>
                element.part_code === row.part_code &&
                element.bin_code === row.bin_code &&
                element.warehouse_code === row.warehouse_code,
        );

        const quantity_allocation = parseInt(row.quantity_allocation.replace(',', ''));
        const quantity = parseInt(row.quantity.replace(',', ''));

        row['quantity_spare'] =
            quantity_allocation !== 0 ? Math.ceil(Math.max(10, quantity_allocation * 0.005)) : 0;
        if (
            quantity >= quantity_allocation &&
            quantity >= quantity_allocation + row.quantity_spare
        ) {
            if (data.length === 0) {
                result.push(row);
            } else {
                result.map(element => {
                    return element.part_code === row.part_code &&
                        element.bin_code === row.bin_code &&
                        element.warehouse_code === row.warehouse_code
                        ? (element['quantity_allocation'] = quantity_allocation)
                        : element;
                });
            }

            this.props.changeAllocationStockData(row);
            this.setState({ editRows: result });
        } else {
            notification.error({
                message: 'Error',
                description: 'The maximum value has been exceeded.',
            });
        }
    };

    handleClick = async () => {
        if (this.state.editRows.length === 0) return;

        try {
            const request = await axios.post('/api/allocation', {
                data: { orderInfo: this.props.selectedOrder, binInfo: this.state.editRows },
            });

            if (request.data === 'success') {
                this.props.fetchAllocationOrderMasterData();
                this.props.resetAllocationBinData();
                this.props.resetAllocationBomData();
                this.props.resetAllocationStockData();
                notification.success({
                    message: 'allocation has been successfully saved',
                });
                this.setState({ loading: false });
            } else {
                notification.error({
                    message: request.data.message,
                    description: 'allocation could not be saved',
                });
                this.setState({ loading: false });
            }
        } catch (err) {
            this.setState({ loading: false });
            return notification.error({
                message: 'allocation could not be saved',
            });
        }
    };

    render() {
        const components = {
            body: {
                row: EditableFormRow,
                cell: EditableCell,
            },
        };
        const columns = this.columns.map(col => {
            if (!col.editable) {
                return col;
            }
            return {
                ...col,
                onCell: record => ({
                    record,
                    editable: col.editable,
                    dataIndex: col.dataIndex,
                    title: col.title,
                    handleSave: this.handleSave,
                }),
            };
        });
        return (
            <div>
                <div className={styles.TopLayout}>
                    <div className={styles.title}>가용재고</div>
                    <Button onClick={this.handleAIOnOpen} className={styles.AIButton} type="ghost">
                        AI color prediction
                    </Button>
                    <Button
                        loading={this.state.loading}
                        onClick={this.handleClick}
                        className={styles.saveButton}
                        type="primary"
                    >
                        Save
                    </Button>
                </div>
                <Table
                    tableLayout="undefined"
                    scroll={{ x: 2500 }}
                    components={components}
                    rowClassName={() => 'editable-row'}
                    bordered
                    dataSource={this.props.allocation.stock}
                    columns={columns}
                    rowKey={({ part_code, warehouse_code, bin_code }) =>
                        `${part_code}||${warehouse_code}||${bin_code}`
                    }
                />
                <AIColorPredictionModal visible={this.state.isAIVisible} onCancel={this.handleAIOnClose} />
            </div>
        );
    }
}

function mapStateToProps({ allocation }) {
    return {
        allocation,
    };
}

export default connect(mapStateToProps, {
    changeAllocationStockData,
    fetchAllocationOrderMasterData,
    resetAllocationBinData,
    resetAllocationBomData,
    resetAllocationStockData,
})(Form.create({ name: 'stock' })(EditableTable));
