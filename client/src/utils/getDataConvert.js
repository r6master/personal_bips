export const getLocalDateTime = (dateTime, typeCode) => {
    try {
        let date = new Date(dateTime);

        if (typeCode === 0) {
            return date.toLocaleDateString();
        } else if (typeCode === 1) {
            return date.toLocaleDateString() + date.toLocaleTimeString();
        }
    } catch (error) {
        return 'N/A';
    }
};

export const getUnitKR = number => {
    try {
        let resultInt = 0;
        if (typeof number === 'string') {
            resultInt = parseInt(number);
        } else {
            resultInt = number;
        }
    
        if (isNaN(number)) {
            console.log(number);
        }
        return resultInt !== null && resultInt !== '' && resultInt.toLocaleString('ko-KR');
    } catch (error) {
        return 'N/A';
    }
};
