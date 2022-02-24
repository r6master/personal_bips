import axios from 'axios';
import * as XLSX from 'xlsx';
/* excelDefinition Structure
excelDefinition = {
    headerRowIndex : INT,
    dataRowIndex : INT,
    header : {
        DB_COLUMN_NAME: EXCEL_HEADER_NAME
    }
}
*/
const readExcelFile = (file, headerRowIndex) => {
    return new Promise((resolve, reject) => {
        if (file === null || file === '' || file === undefined) {
            reject('file open error');
        }

        const reader = new FileReader();
        //read file
        reader.readAsBinaryString(file);

        //file is loaded
        reader.onload = async evt => {
            try {
                /* Parse data */
                const bstr = evt.target.result;
                const wb = XLSX.read(bstr, { type: 'binary' });
                /* Get first worksheet */
                const wsname = wb.SheetNames[0];
                const ws = wb.Sheets[wsname];
                /* Convert array of arrays */
                const data = XLSX.utils.sheet_to_json(ws, { header: headerRowIndex });

                resolve(data);
            } catch (error) {
                reject(error);
            }
        };
        // file open error
        reader.onerror = error => reject(error);
    });
};

const validateExcelHeader = (excelDefinition, header) => {
    let isValid = true;
    let message = [];
    let headerDefinition = Object.values(excelDefinition.header);

    //compare input header and predefined header
    for (let i = 0; i < headerDefinition.length; i++) {
        let definedHeader = headerDefinition[i];
        if (header.findIndex(element => element === definedHeader) === -1) {
            isValid = false;
            message.push(definedHeader);
        }
    }
    return {isValid, message};
};

const getKeyByValue = (object, value) => {
    return Object.keys(object).find(key => object[key] === value);
};

const convertExcelArrayToObject = (excelDefinition, data) => {
    let header = data[excelDefinition.headerRowIndex];
    let definedHeaderIndex = [];
    let results = [];

    //find out actual header index from input data
    for (let i = 0; i < header.length; i++) {
        if (getKeyByValue(excelDefinition.header, header[i])) {
            definedHeaderIndex.push(i);
        }
    }

    //create objects for each row
    for (let i = excelDefinition.dataRowIndex; i < data.length; i++) {
        let row = data[i];
        let rowObject = {};

        for (let j = 0; j < definedHeaderIndex.length; j++) {
            let targetIndex = definedHeaderIndex[j];
            let columnValue = row[targetIndex];
            let dbColumnName = getKeyByValue(excelDefinition.header, header[targetIndex]);

            rowObject[dbColumnName] = columnValue;
        }

        // check key column
        if (Object.keys(excelDefinition.key_column).map(key=>rowObject[key]).findIndex(value=>value === null) === -1) {
            results.push(rowObject);
        }
    }

    return results;
};

export const readExcel = async (file, excelDefinition) => {
    let result = {
        isSuccess: true,
        message: '',
        data: null
    };

    //read excel file
    await readExcelFile(file, excelDefinition.headerRowIndex)
        .catch(error => {
            result.isSuccess = false;
            result.message = error;
        })
        .then(async contents => {
            //validate
            const validateResult = validateExcelHeader(excelDefinition, contents[excelDefinition.headerRowIndex]);
            if (validateResult.isValid) {
                // convert to object
                const convertedData = convertExcelArrayToObject(excelDefinition, contents);
                result.data = convertedData
            } else {
                result.isSuccess = false;
                result.message = `Uploaded header is not matching, missing headers : ${validateResult.message.toString()}`;
            }
        });

    return result;
};

export const uploadExcel = async (data, address) => {
    let result = {
        isSuccess: true,
        message: '',
    };

    //send data
    const request = await axios.post(address, { data });

    if (request.data.message !== 'success') {
        result.isSuccess = false;
        result.message = `Contents Error, ${request.data.message.toString()}...`;
        result.errorList = request.data.errorList
    } else {
        result.message = 'Excel file uploaded successfully';
    }

    return result;
};

export const readExcelAndUpload = async (file, excelDefinition, address) => {
    let result = {
        isSuccess: true,
        message: '',
    };

    //read excel file
    await readExcelFile(file, excelDefinition.headerRowIndex)
        .catch(error => {
            result.isSuccess = false;
            result.message = error;
        })
        .then(async contents => {
            //validate
            if (validateExcelHeader(excelDefinition, contents[excelDefinition.headerRowIndex])) {
                // convert to object
                const convertedData = convertExcelArrayToObject(excelDefinition, contents);

                //send data
                const request = await axios.post(address, {
                    data: convertedData,
                });

                if (request.data.message !== 'success') {
                    result.isSuccess = false;
                    result.message = `Contents Error, ${request.data.message
                        .toString()
                        .substring(0, 200)}...`;
                } else {
                    result.message = 'Excel file uploaded successfully';
                }
            } else {
                result.isSuccess = false;
                result.message = 'Uploaded header is not matching, please check file';
            }
        });

    return result;
};
