import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './UserList.module.css';
import { fetchUserList, resetUserList, updateIsBanned } from '../../actions';
import MaterialTable from 'material-table';
import axios from 'axios';
import { Empty, notification, Modal, Typography, Avatar, Tooltip, Icon } from 'antd';
import { Menu, MenuItem } from '@material-ui/core';

const { Title } = Typography;

const UserList = () => {
    const dispatch = useDispatch();
    const user_list = useSelector(state => state.user_list);
    const [selectedRow, setSelectedRow] = useState(null);
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedUserData, setSelectedUserData] = useState({});
    const [isBanUserModalVisible, setIsBanUserModalVisible] = useState(false);
    const [isBanningUser, setIsBanningUser] = useState(false);

    useEffect(() => {
        dispatch(fetchUserList());

        return () => {
            dispatch(resetUserList());
        };
    }, [dispatch]);

    const handleMenuOpen = (e, data) => {
        setAnchorEl(e.currentTarget);
        setSelectedUserData(data);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const renderActions = () => {
        return [
            rowData => {
                if (rowData.tableData.id === selectedRow) {
                    return {
                        icon: 'more_vert',
                        iconProps: { color: 'action' },
                        tooltip: 'More',
                        onClick: (e, data) => handleMenuOpen(e, data),
                    };
                }
            },
        ];
    };

    const getTableColumns = () => {
        return [
            {
                title: 'NAME',
                field: 'name',
                cellStyle: {
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    maxWidth: 150,
                    minWidth: 150,
                },
                render: ({ name, is_approved }) => {
                    const firstName = name.split(' ')[0];
                    const lastName = name.split(' ')[1];
                    return (
                      <React.Fragment>
                        <Avatar
                          className={styles.UserAvatar}
                          size={30}
                        >
                          {firstName[0].toUpperCase()}
                          {lastName[0].toUpperCase()}
                        </Avatar>
                        <span>
                          {name}{' '}
                          {!is_approved && (
                            <Tooltip title='The user needs approval'>
                              <Icon className={styles.StopIcon} type='stop' />
                            </Tooltip>
                          )}
                        </span>
                      </React.Fragment>
                    );
                  },
            },
            { title: 'EMAIL', field: 'email', searchable: false },
            { title: 'Email Auth', field: 'is_email_auth',headerStyle: { textAlign: 'center' }, cellStyle: { textAlign: 'center'}, searchable: false },
            { title: 'Status', field: 'status', searchable: false },
        ];
    };

    const getTableLocalization = () => {
        return {
            body: {
                emptyDataSourceMessage: !user_list.is_fetching_users &&
                    user_list.users.length === 0 && <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />,
            },
            header: { actions: '' },
        };
    };

    const handleRowStyle = rowData => {
        return {
            backgroundColor:
                rowData && rowData.tableData.id === selectedRow ? '#e6f7ff' : '#ffffff',
            borderLeft:
                rowData && rowData.tableData.id === selectedRow ? '0.3em solid #1890ff' : 'none',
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
            maxBodyHeight: '68vh',
            minBodyHeight: '68vh',
            pageSize: 10,
            pageSizeOptions: [5, 10, 25],
            paginationType: 'normal',
            rowStyle: handleRowStyle,
            search: true,
            searchFieldAlignment: 'left',
            showTitle: false,
        };
    };

    const handleRowClick = (_e, data) => {
        if (selectedRow !== data.tableData.id) {
            setSelectedRow(data.tableData.id);
        }
    };

    const handleBanUser = () => {
        handleBanUserModalOpen();
        handleMenuClose();
    };

    const handleBanUserModalOpen = () => {
        setIsBanUserModalVisible(true);
    };

    const handleBanUserModalClose = () => {
        setIsBanUserModalVisible(false);
    };

    const handleBanUserModalOk = async () => {
        const url =
            selectedUserData.is_approved === null
                ? '/api/approved_user'
                : selectedUserData.is_approved
                ? '/api/suspend_user'
                : '/api/unsuspend_user';

        const errorMsg =
            selectedUserData.is_approved === null
                ? 'There was an error while trying to approved this user'
                : selectedUserData.is_approved
                ? 'There was an error while trying to suspend this user'
                : 'There was an error while trying to unsuspend this user';

        setIsBanningUser(true);

        try {
            const request = await axios.put(url, { id: selectedUserData.id });

            dispatch(
                updateIsBanned({
                    is_approved: request.data.is_approved,
                    id: selectedUserData.id,
                }),
            );

            notification.success({ message: request.data.message });
        } catch (err) {
            notification.error({ message: errorMsg });
        }
        handleBanUserModalClose();
        setIsBanningUser(false);
    };

    return (
        <div className={styles.Mainlayout}>
            <div className={styles.title}>User List</div>
            <MaterialTable
                actions={renderActions()}
                columns={getTableColumns()}
                data={user_list.users}
                isLoading={user_list.is_fetching_users}
                localization={getTableLocalization()}
                options={getTableOptions()}
                style={{ marginBottom: '1em', boxShadow: 'none' }}
                onRowClick={handleRowClick}
            />
            <Menu
                keepMounted
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
            >
                <MenuItem onClick={handleBanUser}>
                    {selectedUserData.is_approved === null
                        ? 'approved user'
                        : selectedUserData.is_approved
                        ? 'Suspend user'
                        : 'Unsuspend user'}
                </MenuItem>
            </Menu>
            <Modal
                title={
                    selectedUserData.is_approved === null
                        ? 'approved user'
                        : selectedUserData.is_approved
                        ? 'Suspend user'
                        : 'Unsuspend user'
                }
                onOk={handleBanUserModalOk}
                onCancel={handleBanUserModalClose}
                okButtonProps={{
                    ghost:
                        selectedUserData.is_approved === null
                            ? true
                            : selectedUserData.is_approved
                            ? true
                            : false,
                    icon: 'check',
                    loading: isBanningUser,
                    type:
                        selectedUserData.is_approved === null
                            ? 'primary'
                            : selectedUserData.is_approved
                            ? 'primary'
                            : 'danger',
                }}
                okText="Yes"
                cancelText="No"
                cancelButtonProps={{ icon: 'close' }}
                visible={isBanUserModalVisible}
            >
                {selectedUserData.is_approved === null ? (
                    <Typography>Are you sure you want to approved this user?</Typography>
                ) : selectedUserData.is_approved ? (
                    <Typography>Are you sure you want to unsuspend this user?</Typography>
                ) : (
                    <Typography>Are you sure you want to suspend this user?</Typography>
                )}
                <Title level={4}>{selectedUserData.name}</Title>
            </Modal>
        </div>
    );
};

export default UserList;
