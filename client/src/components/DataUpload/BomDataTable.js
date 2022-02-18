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
        product_code: '생산품목코드',
        product_name: '생산품목명',
        led: 'LED1',
        process: '생산공정명',
        version: 'BOM버전',
        part_code: '소모품목코드',
        part_name: '소모품목명',
        production_quantity: '생산수량',
        requirement_quantity: '소요량',
    },
    key_column: {
        product_code: '품목코드',
        version: 'BOM버전',
        part_code: '소모품목코드',
    }
    // PURPOSE OF THIS SECTION IS TO REMINND WHICH DATA IS CREATED BY PASRING
    // parseResultColumn: {
    //     kitting_index,
    //     vendor,
    //     package,
    //     quantity
    // }
};

const BomDataTable = () =>{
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

    const parseData = element => {
        let kitting_index = '';
        let pkg = '';
        let vendor = '';
        let quantity = 0;

        try {
            pkg = element.part_name;
            pkg = pkg.match(/\[.*\]/gi);
            pkg += '';

            //vendor
            vendor = pkg.split(']')[0].replace('[', '');

            //kitting index
            if (vendor === 'Samsung') {
                kitting_index = element.part_name.split(' ')[0].split('')[15];
            } else if (pkg.split(']')[1].replace('[', '') === 'Luxeon 3535L HE') {
                kitting_index = pkg.split(']')[3].slice(pkg.indexOf('[') + 1, pkg.length);
            }

            // quantity
            if (element.requirement_quantity !== 0 && element.production_quantity !== 0) {
                quantity = element.requirement_quantity / element.production_quantity;
            }
        } catch (error) {
            console.log(error);
        }

        return {
            kitting_index,
            pkg,
            vendor,
            quantity,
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
            result = await uploadExcel(parsedResult, '/api/data_upload_bom');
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
            <div className={styles.title}>Bom Data</div>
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
export default BomDataTable;
