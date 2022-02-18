import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import OrderMasterTable from './OrderMasterTable';
import { fetchOrderMasterData, resetOrderMasterData } from '../../actions';
import styles from './OrderMaster.module.css';
import { Select } from 'antd';

const { Option } = Select;

const OrderMaster = () => {
    const dispatch = useDispatch();
    const [category, setCategory] = useState('전체');

    useEffect(() => {
        dispatch(fetchOrderMasterData('전체'));
        return () => {
            dispatch(resetOrderMasterData());
        };
    }, [dispatch]);

    const onChangeCategory = (e) =>{
        setCategory(e);
        dispatch(fetchOrderMasterData(e));
    }

    return (
        <div className={styles.MainLayout}>
            <div className={styles.title}>Order List</div>
            <Select className={styles.CategoryStyle} onChange={onChangeCategory} value={category}>
                <Option value="전체">전체</Option>
                <Option value="신규">신규</Option>
                <Option value="할당">할당</Option>
                <Option value="완료">완료</Option>
            </Select>
            <OrderMasterTable status = {category} />
        </div>
    );
};

export default OrderMaster;
