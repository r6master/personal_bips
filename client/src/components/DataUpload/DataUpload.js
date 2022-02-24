import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './DataUpload.module.css';
import OrderDataTable from './OrderDataTable';
import StockDataTable from './StockDataTable';
import BomDataTable from './BomDataTable';
import CoordDataTable from './CoordDataTable';
import { resetDataUploadLog } from '../../actions';

const DataUpload = () => {
    const dispatch = useDispatch();
    const data_upload = useSelector(state => state.data_upload);

    useEffect(() => {
        return () => {
            dispatch(resetDataUploadLog());
        };
    }, [dispatch]);

    return (
        <div className={styles.Mainlayout}>
            <div className={styles.TableContainer}>
                <div className={styles.mainTitle}>Data Upload</div>
                <div className={styles.container}>
                    <OrderDataTable />
                </div>
                <div className={styles.container}>
                    <StockDataTable />
                </div>
                <div className={styles.container}>
                    <BomDataTable />
                </div>
                <div className={styles.container}>
                    <CoordDataTable />
                </div>
            </div>
            <div className={styles.logLayout}>
                {Array.isArray(data_upload.log) && data_upload.log.map(element => {
                    return (
                        <div className={styles.logBox}>
                            <b>[ {element.timeStamp} ]</b>
                            {element.log}
                            {Array.isArray(element.errorList) && element.errorList.map(item=> <div>{item}</div>)}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default DataUpload;
