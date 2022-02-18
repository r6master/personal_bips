import React,{useState} from 'react';
import styles from './DataUpload.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { notification, Button } from 'antd';
import { readExcel, uploadExcel } from '../../utils/excelUploder';
import { setDataUploadLog } from '../../actions';

//Excel definition
const excelDefinition = {
    headerRowIndex: 1,
    dataRowIndex: 2,
    header: {
        order_number: 'P/O NO.',
        product_code: '품목코드',
        date_code: '일자-No.',
        project_code: '프로젝트명',
        quantity: '수량',
        date_deadline: '납기일자',
    },
    key_column: {
        order_number: 'P/O NO.',
        product_code: '품목코드'
    }
};

const OrderDataTable = () => {
    const dispatch = useDispatch();
    const [file, setFile] = useState('');
    const [loading, setLoading] = useState(false);
    const data_upload = useSelector(state => state.data_upload);

    const filePathset = (e) => {
        e.stopPropagation();
        e.preventDefault();
        var file = e.target.files[0];
        setFile(file);
    }

    const requestToUpload = async(file) => {
        if (file === '') return;

        setLoading(true);
        //read file
        let result = await readExcel(file, excelDefinition);

        if (result.isSuccess) {
            // upload
            result = await uploadExcel(result.data, '/api/data_upload_order');
        }

        if (result.isSuccess) {
            setLoading(false);
            return notification.success({
                message: 'Success',
                description: result.message,
            });
        } else {
            setLoading(false);
            let log = data_upload.log;
            let today = new Date();
            log.push({timeStamp: today.toLocaleString(), log: result.message, errorList: result.errorList});
            dispatch(setDataUploadLog(log));
        }
    }

    return (
        <div>
            <div className={styles.title}>Order Data</div>
            <input
                type="file"
                id="file"
                onChange={(e) =>filePathset(e)}
            />
            <div>
                <Button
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
}
export default OrderDataTable;
