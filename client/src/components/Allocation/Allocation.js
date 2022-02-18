import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './Allocation.module.css';
import {
    fetchAllocationOrderMasterData,
    resetAllocationOrderMasterData,
    resetAllocationBinData,
    resetAllocationBomData,
    resetAllocationStockData,
} from '../../actions';
import AllocationOrderMasterTable from './AllocationOrderMasterTable';
import AllocationBomTable from './AllocationBomTable';
import AllocationBinTable from './AllocationBinTable';
import AllocationStockTable from './AllocationStockTable';
import AllocationKittingRule from './AllocationKittingRule';

const Allocation = () => {
    const dispatch = useDispatch();
    const allocation = useSelector(state => state.allocation);
    const [selectedOrder, setSelectedOrder] = useState('');

    const handleSelectedOrder = (orderInfo) => {
        setSelectedOrder(orderInfo);
    }

    useEffect(() => {
        dispatch(fetchAllocationOrderMasterData());

        return () => {
            dispatch(resetAllocationOrderMasterData());
            dispatch(resetAllocationBinData());
            dispatch(resetAllocationBomData());
            dispatch(resetAllocationStockData());
        };
    }, [dispatch]);

    return (
        <div className={styles.Mainlayout}>
            <div className={styles.TableContainer}>
                <AllocationOrderMasterTable handleSelectedOrder={handleSelectedOrder} />
                <AllocationBomTable />
                <AllocationBinTable />
                <AllocationStockTable selectedOrder={selectedOrder}/>
            </div>
            <div className={styles.ContentsContainer}>
            {allocation.bin.length > 0 && <AllocationKittingRule data={allocation.bin} />}
            </div>
        </div>
    );
};

export default Allocation;
