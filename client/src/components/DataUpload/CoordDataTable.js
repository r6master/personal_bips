import React, { useState } from 'react';
import styles from './DataUpload.module.css';
import { Button, notification } from 'antd';
import { readExcel, uploadExcel } from '../../utils/excelUploder';
import { useDispatch, useSelector } from 'react-redux';
import { setDataUploadLog } from '../../actions';

//Excel definition
const excelDefinition = {
    headerRowIndex: 1,
    dataRowIndex: 2,
    header: {
        product_name: '제품명',
        product_code: '제품코드',
        slot_name: '슬롯명',
        x: 'x',
        y: 'y',
        // string_restriction: 'string restriction',
    },
    key_column: {
        product_code: '제품코드',
        slot_name: '슬롯명',
    },
};

const CoordDataTable = () => {
    const dispatch = useDispatch();
    const [file, setFile] = useState('');
    const [loading, setLoading] = useState(false);
    const data_upload = useSelector(state => state.data_upload);

    const filePathset = e => {
        e.stopPropagation();
        e.preventDefault();
        var file = e.target.files[0];
        setFile(file);
    };

    const requestToUpload = async file => {
        if (file === '') return;

        //read file
        let result = await readExcel(file, excelDefinition);

        if (result.isSuccess) {
            // upload
            result = await uploadExcel(result.data, '/api/data_upload_coord');
        }

        if (result.isSuccess) {
            return notification.success({
                message: 'Success',
                description: result.message,
            });
        } else {
            setLoading(false);
            let log = data_upload.log;
            let today = new Date();
            log.push({
                timeStamp: today.toLocaleString(),
                log: result.message,
                errorList: result.errorList,
            });
            dispatch(setDataUploadLog(log));
        }
    };

    return (
        <div>
            <div className={styles.title}>Coordinates Data</div>
            <input type="file" id="file" onChange={e => filePathset(e)} />

            <div>
                <Button
                    type="primary"
                    icon="upload"
                    loading={loading}
                    onClick={() => {
                        requestToUpload(file);
                    }}
                >
                    Upload File
                </Button>
            </div>
        </div>
    );
};
export default CoordDataTable;
