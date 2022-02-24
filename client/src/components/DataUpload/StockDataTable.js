import React,{useState} from 'react';
import styles from './DataUpload.module.css';
import {  Button, notification } from 'antd';
import { readExcel, uploadExcel } from '../../utils/excelUploder';
import { useDispatch, useSelector } from 'react-redux';
import { setDataUploadLog } from '../../actions';


const excelDefinition = {
    headerRowIndex: 1,
    dataRowIndex: 2,
    header: {
        part_code: '품목코드',
        warehouse_code: '창고코드',
        bin_code: 'Bin코드',
        warehouse_name: '창고명',
        quantity: '재고수량',
        part_name: '품목명',
    },
    key_column: {
        part_code: '품목코드',
        warehouse_code: '창고코드',
        bin_code: 'Bin코드',
    }
    // PURPOSE OF THIS SECTION IS TO REMINND WHICH DATA IS CREATED BY PASRING
    // parseResultColumn: {
    //     color,
    //     flux,
    //     vt
    // }
};

const StockDataTable = () =>{
    const dispatch = useDispatch();
    const [file, setFile] = useState('');
    const [loading, setLoading] = useState(false);
    const data_upload = useSelector(state => state.data_upload);

    const filePathset = (e) => {
        e.stopPropagation();
        e.preventDefault();
        var file = e.target.files[0];
        setFile(file)
    }

    const parseData = element => {
        let color = '';
        let flux = '';
        let vt = '';

        try {
            let pkg = element.part_name;
            pkg = pkg.match(/\[.*\]/gi);
            pkg += '';

            let vendor = pkg.split(']')[0].replace('[', '');

            if (vendor === 'Samsung') {
                switch (element.bin_code.length) {
                    case 6:
                        vt = element.bin_code.substring(0, 2);
                        color = element.bin_code.substring(3, 4);
                        flux = element.bin_code.substring(4, 6);
                        break;
                    case 8:
                        vt = element.bin_code.substring(0, 4);
                        color = element.bin_code.substring(5, 6);
                        flux = element.bin_code.substring(6, 8);
                        break;
                    case 14:
                        vt = element.bin_code.substring(7, 9);
                        color = element.bin_code.substring(10, 11);
                        flux = element.bin_code.substring(11, 13);
                        break;
                    default:
                        break;
                }
            } else if (vendor === 'Lumileds') {
                switch (element.bin_code.length) {
                    case 4:
                        vt = element.bin_code.substring(3, 4);
                        color = element.bin_code.substring(2, 3);
                        flux = element.bin_code.substring(0, 1);
                        break;
                    case 5:
                        vt = element.bin_code.substring(4, 5);
                        color = element.bin_code.substring(3, 4);
                        flux = element.bin_code.substring(0, 2);
                        break;
                    default:
                        break;
                }
            }
        } catch (error) {
            console.log(error);
        }

        return {
            color,
            flux,
            vt,
        };
    };

     const requestToUpload = async(file) => {
        if (file === '') return;

        setLoading(true);

        //read file
        let result = await readExcel(file, excelDefinition);

        if (result.isSuccess) {
            // parse
            const parsedResult = result.data.map(element => {
                let parsedElement = { ...element, ...parseData(element) };
                return parsedElement;
            });

            // upload
            result = await uploadExcel(parsedResult, '/api/data_upload_stock');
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
            <div className={styles.title}>Stock Data</div>
            <input
                type="file"
                id="file"
                onChange={(e) => filePathset(e)}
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

export default StockDataTable;
