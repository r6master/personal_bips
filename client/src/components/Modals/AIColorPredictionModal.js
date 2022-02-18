import { Modal, Select, Input, Button, notification } from 'antd';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import styles from './Modals.module.css';
import axios from 'axios';

const { Option } = Select;
const AIColorPredictionModal = props => {
    const allocation = useSelector(state => state.allocation);
    const [bin1List, setBin1List] = useState(null);
    const [bin2List, setBin2List] = useState(null);
    const [bin1ColorCode, setBin1ColorCode] = useState('');
    const [bin2ColorCode, setBin2ColorCode] = useState('');
    const [bin1Count, setBin1Count] = useState(0);
    const [bin2Count, setBin2Count] = useState(0);
    const [selectedPackage, setSelectedPackage] = useState('');
    const [result, setResult] = useState({
        x: null,
        y: null,
    });
    const [loading, setLoading] = useState(false);

    let packages = [];
    allocation.bom.map(element => packages.push(element.package));
    packages = [...new Set(packages)];

    useEffect(() => {
        return () => {};
    }, []);

    const onChangePackage = e => {
        setBin1ColorCode('');
        setBin2ColorCode('');
        setBin1Count(0);
        setBin2Count(0);
        setBin1List(null);
        setBin2List(null);
        setResult({
            x: null,
            y: null,
        });

        let binList = [];
        let colorCodeList = [];
        allocation.bin
            .filter(item => item.package === e)
            .map(element => colorCodeList.push(element.color));
        colorCodeList = [...new Set(colorCodeList)];

        colorCodeList.map(element => binList.push(<Option value={element}>{element}</Option>));
        setSelectedPackage(e);
        setBin1List(binList);
    };

    const onChangeBin1 = value => {
        let binList = [];
        let colorCodeList = [];
        allocation.bin
            .filter(item => item.package === selectedPackage && item.color !== value)
            .map(element => colorCodeList.push(element.color));

        colorCodeList = [...new Set(colorCodeList)];

        colorCodeList.map(element => binList.push(<Option value={element}>{element}</Option>));

        setBin1ColorCode(value);
        setBin2List(binList);
    };

    const onChangeBin2 = value => {
        setBin2ColorCode(value);
    };

    const onChangeBin1Count = e => {
        let num = e.target.value;

        if (e.target.value === '') {
            setBin1Count(0);
            return;
        }

        if (!isFinite(num)) return;
        num = num.toString();

        if (num !== '0' && !num.includes('.')) {
            num = num.replace(/^0+/, '');
        }

        setBin1Count(num);
    };

    const onChangeBin2Count = e => {
        let num = e.target.value;

        if (e.target.value === '') {
            setBin2Count(0);
            return;
        }

        if (!isFinite(num)) return;
        num = num.toString();

        if (num !== '0' && !num.includes('.')) {
            num = num.replace(/^0+/, '');
        }

        setBin2Count(num);
    };

    const onClickPredict = async () => {
        if (selectedPackage !== '[Samsung][LM561B+][Ra80][4000K]') {
            notification.error({
                message: 'No information exists for that package.',
            });
            return;
        }
        setLoading(true);

        const request = await axios.get(
            '/api/allocation_execution?package=' +
                selectedPackage +
                '&bin1ColorCode=' +
                bin1ColorCode +
                '&bin1Count=' +
                bin1Count +
                '&bin2ColorCode=' +
                bin2ColorCode +
                '&bin2Count=' +
                bin2Count,
        );
        const { data } = request;

        if (data.message === 'success') {
            notification.success({
                message: 'success',
                description: '분석에 성공하였습니다.',
            });

            setResult({ x: data.x, y: data.y });
        }
        setLoading(false);
    };

    const onCancel = () => {
        setSelectedPackage('');
        setBin1ColorCode('');
        setBin2ColorCode('');
        setBin1Count(0);
        setBin2Count(0);
        setBin1List(null);
        setBin2List(null);
        setResult({
            x: null,
            y: null,
        });
        props.onCancel();
    };
    return (
        <Modal
            centered
            cancelText="Close"
            cancelButtonProps={{ style: { display: 'none' } }}
            okButtonProps={{ style: { display: 'none' } }}
            onCancel={onCancel}
            title="AI 색조도 예측"
            visible={props.visible}
        >
            <div>
                <div className={styles.title}>Package</div>
                <Select
                    style={{ width: '400px' }}
                    onChange={onChangePackage}
                    value={selectedPackage}
                >
                    {packages.map(element => {
                        return <Option value={element}>{element}</Option>;
                    })}
                </Select>
            </div>
            <div>
                {bin1List !== null && <div className={styles.title}>Bin</div>}
                {bin1List !== null && (
                    <Input
                        className={styles.binInput}
                        addonBefore={
                            <Select
                                style={{ width: 100 }}
                                onChange={onChangeBin1}
                                value={bin1ColorCode}
                            >
                                {bin1List}
                            </Select>
                        }
                        onChange={onChangeBin1Count}
                        value={bin1Count}
                        disabled={bin1ColorCode === '' ? true : false}
                    />
                )}

                {bin2List !== null && <div className={styles.title}>Bin</div>}
                {bin2List !== null && (
                    <Input
                        className={styles.binInput}
                        addonBefore={
                            <Select
                                style={{ width: 100 }}
                                onChange={onChangeBin2}
                                value={bin2ColorCode}
                            >
                                {bin2List}
                            </Select>
                        }
                        onChange={onChangeBin2Count}
                        value={bin2Count}
                        disabled={bin2ColorCode === '' ? true : false}
                    />
                )}
            </div>
            {bin1Count !== 0 && bin2Count !== 0 && (
                <Button className={styles.PredictButton} onClick={onClickPredict} loading={loading}>
                    Predict
                </Button>
            )}
            {result.x !== null && result.y !== null && (
                <div>
                    <div className={styles.title}>Result</div>
                    <div className={styles.RowLayout}>
                        <Input
                            className={styles.coordView}
                            addonBefore={'X'}
                            value={result.x}
                            disabled="false"
                        />
                        <Input
                            className={styles.coordView}
                            addonBefore={'Y'}
                            value={result.y}
                            disabled="false"
                        />
                    </div>
                </div>
            )}
        </Modal>
    );
};

export default AIColorPredictionModal;
