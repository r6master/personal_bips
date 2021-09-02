import React, { useState } from 'react';
import { Empty, Form } from 'antd';
import MaterialTable from 'material-table';
import { useSelector } from 'react-redux';

const tableStyle = { marginBottom: '1em', boxShadow: 'none' };

const TestComponentTable = () => {
    const test = useSelector(state => state.test);
    const [selectedItem, setSelectedItem] = useState(null);

    const handleRowStyle = rowData => {
        return {
            backgroundColor:
                rowData && rowData.tableData.id === selectedItem ? '#e6f7ff' : '#ffffff',
            borderLeft:
                rowData && rowData.tableData.id === selectedItem ? '0.3em solid #1890ff' : 'none',
        };
    };

    const handleRowClick = (_e, data) => {
        if (selectedItem !== data.tableData.id) {
            setSelectedItem(data.tableData.id);
        }
    };

    const getColumns = () => {
        return [
            { title: 'S/N', field: 'sn', searchable: false },
            { title: 'EMAIL', field: 'email', searchable: true },
            { title: 'NAME', field: 'name', searchable: false },
        ];
    };

    const getTableLocalization = () => {
        return {
            body: {
                emptyDataSourceMessage: selectedItem === null && (
                    <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
                ),
            },
            header: { actions: '' },
        };
    };

    const getTableOptions = () => {
        return {
            actionsColumnIndex: -1,
            draggable: false,
            debounceInterval: 500,
            emptyRowsWhenPaging: false,
            headerStyle: {
                backgroundColor: '#1890ff',
                color: '#ffffff',
            },
            maxBodyHeight: '500px',
            minBodyHeight: '500px',
            pageSize: 10,
            pageSizeOptions: [5, 10, 25],
            paginationType: 'normal',
            rowStyle: handleRowStyle,
            search: true,
            searchFieldAlignment: 'left',
            showTitle: false,
            sorting: true,
        };
    };

    return (
        <div>
            <Form.Item label={'User List'}>
                <MaterialTable
                    columns={getColumns()}
                    data={test.data}
                    localization={getTableLocalization()}
                    options={getTableOptions()}
                    style={tableStyle}
                    onRowClick={handleRowClick}
                />
            </Form.Item>
        </div>
    );
};

export default TestComponentTable;
