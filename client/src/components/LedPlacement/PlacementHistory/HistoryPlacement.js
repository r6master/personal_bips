import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from '../LedPlacement.module.css';
import { Select, Input, Button, Radio, notification, Modal } from 'antd';
import {
    fetchPlacementResultData,
    resetBinList,
    resetLEDPlacements,
    resetResult,
    resetResultCoord,
    setHistoryPlacements,
    setHistoryResult,
    setLEDPlacements,
} from '../../../actions';
import axios from 'axios';
import { select } from 'd3-selection';
import { scaleLinear } from 'd3-scale';
import * as d3 from 'd3';
import { setResult, setManualPlacement } from '../../../actions';
import ManualPlacementModal from '../../Modals/ManualPlacementModal';
import ConfirmModal from '../../Common/ConfirmModal';
import { getHistoryResultCoord } from '../../../utils/getResultCoord';

const { Option } = Select;

const HistoryPlacement = props => {
    const dispatch = useDispatch();
    const placement = useSelector(state => state.placement);
    const history = useSelector(state => state.history);
    const product = useSelector(state => state.product);
    const manual_placement = useSelector(state => state.manual_placement);
    const [loading, setLoading] = useState(false);
    const [isNewWindow, setIsNewWindow] = useState(false);
    const [isManualPlacement, setIsManualPlacement] = useState(false);
    const [bin, setBin] = useState('0');
    const [parentBin, setParentBin] = useState(null);
    const [selectBinList, setSelectBinList] = useState(null);
    const [bin1Value, setBin1Value] = useState(0);
    const [bin2Value, setBin2Value] = useState(0);
    const [algorithmValue, setAlgorithmValue] = useState('2');
    const [radiusValue, setRadiusValue] = useState(0);
    const [radiusResult, setRadiusResultValue] = useState(0);
    const [resultResult, setResultResult] = useState([]);
    const [isDisabled, setIsDisabled] = useState(false);
    const [showResultScreen, setShowResultScreen] = useState(false);
    const [isBinSelectDisabled, setIsBinSelectDisabled] = useState(false);

    const [isSaveModal, setIsSaveModal] = useState(false);
    const [isResultModal, setIsResultModal] = useState(false);
    const [resultCoords, setResultCoords] = useState([]);
    const [initCoords, setInitCoords] = useState('');
    const [initResult, setInitResult] = useState([]);
    const [initBin, setInitBin] = useState('0');

    const radioStyle = {
        display: 'block',
        height: '30px',
        lineHeight: '30px',
    };
    const led1_ref = useRef(null);
    const led2_ref = useRef(null);
    const led_ref = useRef(null);

    // useEffect(() => {
    //     dispatch(resetResult());

    //     initLEDPlacement(product.selected_product);
    // }, []);

    useEffect(() => {
        if (product.selected_product) {
            setShowResultScreen(false);
            setResultResult([]);
            setResultCoords([]);
            setIsDisabled(false);
        }
    }, [product.selected_product]);

    useEffect(() => {
        const children = [];
        for (let i = 0; i < placement.placement_result_coord.length; i++) {
            children.push(<Option key={i}>{i + 1}</Option>);
        }
        setSelectBinList(children);
    }, [placement.placement_result_coord.length]);

    useEffect(() => {
        let coordStr = '';
        let results = [];
        if (history.history_placements.length === 1) {
            for (let i = 0; i < placement.placement_result_coord.length; i++) {
                if (i != initBin) {
                    const selectedBin = placement.placement_result_coord[i];
                    const slotNames = selectedBin.slot.split(',');
                    const quantity = placement.placement_result_coord[i].quntity;
                    const coords = selectedBin.coord.map((element, index) => ({
                        slot_name: slotNames[index],
                        ...element,
                    }));

                    results = [...results, { quantity, bin: '2', id: i, coords }];
                    // results.push(obj);

                    setInitResult(results);
                }
            }

            const selectedBin = placement.placement_result_coord[initBin];
            // const selectedBin = placement.placement_result_coord[e - 1];
            const slotNames = selectedBin.slot.split(',');

            const coords = selectedBin.coord.map((element, index) => ({
                ...element,
                slot_name: slotNames[index],
            }));
            coords.forEach(item => {
                coordStr += item.slot_name + ':';
                coordStr += item.x + ':';
                coordStr += item.y + ':';
                coordStr += ';';
                // coordStr += item.string_restriction + ';';
            });
            setInitCoords(coordStr);
        }
    }, [initBin]);

    useEffect(() => {
        if (history.history_placements.length > 1) {
            let parenBinTemp =
                history.history_placements[history.history_placements.length - 1].parent_bin;
            setParentBin(parenBinTemp);
            setBin(history.history_placements[history.history_placements.length - 1].bin);
            setAlgorithmValue(
                history.history_placements.find(element => element.bin === parenBinTemp).algorithm,
            );
            setRadiusValue(
                parseInt(
                    history.history_placements.find(element => element.bin === parenBinTemp).radius,
                ),
            );
            const children = [];
            for (let i = 0; i < 2; i++) {
                children.push(
                    <Option
                        key={
                            history.history_placements[history.history_placements.length - 1]
                                .select_bin_list[i]
                        }
                    >
                        {
                            history.history_placements[history.history_placements.length - 1]
                                .select_bin_list[i]
                        }
                    </Option>,
                );
            }

            setSelectBinList(children);
        }

        if (history.history_placements.length === 1) {
            select('#bin_' + bin + 'led1_chart').remove();
            select('#bin_' + bin + 'led2_chart').remove();
            select('#bin_' + bin + 'led_chart').remove();
            setBin('0');
            setParentBin(null);
            setBin1Value(0);
            setBin2Value(0);
            setAlgorithmValue('2');
            setRadiusValue(0);
            setRadiusResultValue(0);
        }

        return () => {};
    }, [history.history_placements, parentBin]);

    const initLEDPlacement = productCode => {
        dispatch(fetchPlacementResultData(productCode));
        let result = [];
        let obj = {};
        obj['bin'] = '0';
        obj['bin_coords'] = 'null';
        result.push(obj);
        dispatch(setLEDPlacements(result));
    };
    const xMax = data => {
        return Math.max.apply(
            Math,
            data.map(i => {
                return i.x;
            }),
        );
    };

    const xMin = data => {
        return Math.min.apply(
            Math,
            data.map(i => {
                return i.x;
            }),
        );
    };

    const yMax = data => {
        return Math.max.apply(
            Math,
            data.map(i => {
                return i.y;
            }),
        );
    };

    const yMin = data => {
        return Math.min.apply(
            Math,
            data.map(i => {
                return i.y;
            }),
        );
    };

    const drawChart = (coords1, coords2) => {
        var margin = { top: 30, right: 0, bottom: 0, left: 30 },
            width = 150 - margin.left - margin.right,
            height = 150 - margin.top - margin.bottom;

        //led
        var led_xScale = scaleLinear()
            .domain([
                xMin(coords1) < xMin(coords2) ? xMin(coords1) : xMin(coords2),
                xMax(coords1) > xMax(coords2) ? xMax(coords1) : xMax(coords2),
            ]) // input
            .range([0, width]); // output

        var led_yScale = scaleLinear()
            .domain([
                yMin(coords1) < yMin(coords2) ? yMin(coords1) : yMin(coords2),
                yMax(coords1) > yMax(coords2) ? yMax(coords1) : yMax(coords2),
            ]) // input
            .range([0, height]); // output

        var led_xScale1 = scaleLinear()
            .domain([xMin(coords1), xMax(coords1)]) // input
            .range([0, width]); // output

        var led_yScale1 = scaleLinear()
            .domain([yMin(coords1), yMax(coords1)]) // input
            .range([0, height]); // output
        var led_xScale2 = scaleLinear()
            .domain([xMin(coords2), xMax(coords2)]) // input
            .range([0, width]); // output

        var led_yScale2 = scaleLinear()
            .domain([yMin(coords2), yMax(coords2)]) // input
            .range([0, height]); // output

        var led1_svg = select(led1_ref.current)
            .append('svg')
            .attr('id', 'bin_' + bin + 'led1_chart')
            .attr('width', 180)
            .attr('height', 180)
            .append('g')
            // .attr('transform', 'translate(35,30)');
            .attr('transform', 'translate(30,30)');

        var led2_svg = select(led2_ref.current)
            .append('svg')
            .attr('id', 'bin_' + bin + 'led2_chart')
            .attr('width', 180)
            .attr('height', 180)
            .append('g')
            .attr('transform', 'translate(30,30)');

        var led_svg = select(led_ref.current)
            .append('svg')
            .attr('id', 'bin_' + bin + 'led_chart')
            .attr('width', 180)
            .attr('height', 180)
            .append('g')
            .attr('transform', 'translate(30,30)');

        led1_svg
            .append('g')
            .attr('class', 'x axis')
            .attr('transform', 'translate(0, 0)')
            .attr('opacity', 0)
            .call(d3.axisTop(led_xScale1))
            .append('g')
            .attr('class', 'y axis')
            .attr('transform', 'translate(0, 0)')
            .attr('opacity', 0)
            .call(d3.axisRight(led_yScale1));

        led2_svg
            .append('g')
            .attr('class', 'x axis')
            .attr('transform', 'translate(0, 0)')
            .attr('opacity', 0)
            .call(d3.axisTop(led_xScale2))
            .append('g')
            .attr('class', 'y axis')
            .attr('transform', 'translate(0, 0)')
            .attr('opacity', 0)
            .call(d3.axisRight(led_yScale2));

        led_svg
            .append('g')
            .attr('class', 'x axis')
            .attr('transform', 'translate(0, 0)')
            .attr('opacity', 0)
            .call(d3.axisTop(led_xScale))
            .append('g')
            .attr('class', 'y axis')
            .attr('transform', 'translate(0, 0)')
            .attr('opacity', 0)
            .call(d3.axisRight(led_yScale));

        led1_svg
            .selectAll('.dot')
            .data(coords1)
            .enter()
            .append('circle') // Uses the enter().append() method
            .attr('class', 'dot') // Assign a class for styling
            .style('fill', 'green')
            .attr('cx', function (d, i) {
                return led_xScale1(d.x);
            })
            .attr('cy', function (d) {
                return led_yScale1(d.y);
            })
            .attr('r', 2);

        led2_svg
            .selectAll('.dot')
            .data(coords2)
            .enter()
            .append('circle') // Uses the enter().append() method
            .attr('class', 'dot') // Assign a class for styling
            .style('fill', 'red')
            .attr('cx', function (d, i) {
                return led_xScale2(d.x);
            })
            .attr('cy', function (d) {
                return led_yScale2(d.y);
            })
            .attr('r', 2);

        led_svg
            .selectAll('.dot')
            .data(coords1)
            .enter()
            .append('circle') // Uses the enter().append() method
            .attr('class', 'led1_dot') // Assign a class for styling
            .style('fill', 'green')
            .attr('cx', function (d, i) {
                return led_xScale(d.x);
            })
            .attr('cy', function (d) {
                return led_yScale(d.y);
            })
            .attr('r', 2);

        led_svg
            .selectAll('.dot')
            .data(coords2)
            .enter()
            .append('circle') // Uses the enter().append() method
            .attr('class', 'led2_dot') // Assign a class for styling
            .style('fill', 'red')
            .attr('cx', function (d, i) {
                return led_xScale(d.x);
            })
            .attr('cy', function (d) {
                return led_yScale(d.y);
            })
            .attr('r', 2);
    };

    const onClickPlacement = async () => {
        try {
            if (product.selected_product === '') {
                notification.error({
                    message: 'Please select a product',
                });
                return;
            }

            setLoading(true);
            let result = history.history_placements;
            result.map(async (element, index) => {
                if (element.bin === bin) {
                    element['algorithm'] = algorithmValue;
                    element['product_code'] = product.selected_product;
                    element['radius'] = radiusValue;

                    if (parentBin !== null) {
                        let coords = null;
                        let coordStr = '';
                        if (bin.charAt(bin.length - 1) === '1') {
                            coords = history.history_placements.find(
                                item => item.bin === parentBin,
                            ).bin1_coords;
                        } else if (bin.charAt(bin.length - 1) === '2') {
                            coords = history.history_placements.find(
                                item => item.bin === parentBin,
                            ).bin2_coords;
                        }

                        coords.forEach(item => {
                            coordStr += item.slot_name + ':';
                            coordStr += item.x + ':';
                            coordStr += item.y + ':';
                            coordStr += ';';
                            // coordStr += item.string_restriction + ';';
                        });
                        element['bin_coords'] = coordStr;
                        // element['bin_coords'] = coordStr;
                    }

                    if (initCoords !== '') {
                        element['bin_coords'] = initCoords;
                    }
                    for (let i = 0; i < 2; i++) {
                        if (i === 0) element['bin1'] = bin1Value;
                        else if (i === 1) element['bin2'] = bin2Value;
                    }

                    const request = await axios.put('/api/placement_execution', {
                        product_code: element['product_code'],
                        algorithm: element['algorithm'],
                        bin1_count: element['bin1'],
                        bin2_count: element['bin2'],
                        bin_coords: element['bin_coords'],
                        // bin_coords: element['bin_coords'],
                        radius: element['radius'],
                        // radius: 24,
                    });

                    const { data } = request;

                    if (data.message === 'success') {
                        setShowResultScreen(true);
                        notification.success({
                            message: 'success',
                            description: '분석에 성공하였습니다.',
                        });

                        element['bin1_coords'] = data.bin1_coords;
                        element['bin2_coords'] = data.bin2_coords;
                        element['radius'] = data.radius;

                        //페이지 이동
                        setRadiusValue(data.radius);
                        setRadiusResultValue(data.radiusResult);

                        //배치 표출
                        select('#bin_' + bin + 'led1_chart').remove();
                        select('#bin_' + bin + 'led2_chart').remove();
                        select('#bin_' + bin + 'led_chart').remove();
                        drawChart(data.bin1_coords, data.bin2_coords);

                        //최종결과
                        let result = history.history_result;

                        if (initResult.length !== 0) {
                            initResult.forEach(element => result.push(element));
                            setInitResult([]);
                        }

                        if (!Array.isArray(result)) {
                            result = [];
                        }

                        result = result.filter(item => {
                            return item.bin !== bin;
                        });

                        let obj1 = {};
                        obj1['id'] = 1;
                        obj1['bin'] = bin;
                        obj1['parentBin'] = parentBin;
                        obj1['coords'] = data.bin1_coords;
                        result.push(obj1);

                        let obj2 = {};
                        obj2['id'] = 2;
                        obj2['bin'] = bin;
                        obj2['parentBin'] = parentBin;
                        obj2['coords'] = data.bin2_coords;
                        result.push(obj2);

                        //최종결과에서 현재 Bin들의 부모Bin을 제거
                        result = result.filter(item => {
                            if (item.bin === parentBin) {
                                if (item.id === parseInt(bin.charAt(bin.length - 1))) {
                                    return;
                                }
                            }
                            return item;
                        });

                        dispatch(setHistoryResult(result));

                        let resultStr = [];
                        let slotStr = '';
                        data.bin1_coords.forEach(item => {
                            slotStr += item.slot_name + ',';
                        });
                        slotStr = slotStr.slice(0, -1);

                        resultStr.push(
                            <div
                                className={styles.resultViewResult}
                                key={result[index].coords[0].x}
                            >
                                <br />
                                {'[' + data.bin1_coords.length + ']   ' + slotStr}
                            </div>,
                        );

                        slotStr = '';
                        data.bin2_coords.forEach(item => {
                            slotStr += item.slot_name + ',';
                        });
                        slotStr = slotStr.slice(0, -1);

                        resultStr.push(
                            <div
                                className={styles.resultViewResult}
                                key={result[index].coords[0].y}
                            >
                                <br />
                                {'[' + data.bin2_coords.length + ']   ' + slotStr}
                            </div>,
                        );

                        setResultResult(resultStr);

                        setLoading(false);
                    } else {
                        setLoading(false);
                        notification.error({
                            message: 'error',
                            description: data.description,
                        });
                    }
                    return element;
                }
            });
            setInitCoords('');
            dispatch(setHistoryPlacements(result));
            setIsBinSelectDisabled(true);
        } catch (e) {
            notification.error({
                message: e,
            });
        }
    };

    const onChangeBin1 = e => {
        let num = e.target.value;

        if (e.target.value === '') {
            setBin1Value(0);
            return;
        }

        if (!isFinite(num)) return;
        num = num.toString();

        if (num !== '0' && !num.includes('.')) {
            num = num.replace(/^0+/, '');
        }
        setBin1Value(num);
    };

    const onChangeBin2 = e => {
        let num = e.target.value;

        if (e.target.value === '') {
            setBin2Value(0);
            return;
        }

        if (!isFinite(num)) return;
        num = num.toString();

        if (num !== '0' && !num.includes('.')) {
            num = num.replace(/^0+/, '');
        }
        setBin2Value(num);
    };

    const onChangeRadius = e => {
        let num = e.target.value;

        if (e.target.value === '') {
            setRadiusValue(0);
            return;
        }

        if (!isFinite(num)) return;
        num = num.toString();

        if (num !== '0' && !num.includes('.')) {
            num = num.replace(/^0+/, '');
        }
        setRadiusValue(num);
    };

    const onChange = e => {
        setAlgorithmValue(e.target.value);
    };

    const onClickNewWindow = () => {
        const data = history.history_placements.find(element => element.bin === bin);

        if (data['bin1_coords'] === undefined || data['bin2_coords'] === undefined) {
            notification.error({
                message: 'error',
                description: '배치 결과 값이 없습니다.',
            });
            return;
        }

        let selectedItem = [];
        let result = history.history_placements;
        let obj = {};
        if (bin === '0' || '2' || '3' || '4' || '5') {
            selectedItem.push('1-1');
            selectedItem.push('1-2');
        } else {
            selectedItem.push(bin + '-1');
            selectedItem.push(bin + '-2');
        }

        obj['parent_bin'] = bin;

        if (history.history_placements.filter(element => element.parent_bin === bin).length === 1) {
            if (
                history.history_placements.find(element => element.bin === selectedItem[0]) === null
            ) {
                obj['bin'] = selectedItem[0];
                setIsNewWindow(true);
            } else {
                obj['bin'] = selectedItem[1];
                setIsNewWindow(true);
            }
        } else {
            obj['bin'] = selectedItem[0];
        }

        obj['select_bin_list'] = selectedItem;

        result.push(obj);
        dispatch(setHistoryPlacements(result));
        setIsDisabled(true);
    };

    const onChangeBin = e => {
        setInitBin(e);

        let result = history.history_placements;

        result.forEach(element => {
            if (element.bin === bin) {
                element['bin'] = e;
                setBin(e);
            }
        });
        dispatch(setHistoryPlacements(result));
    };

    const onSave = async () => {
        if (product.selected_product === '' || history.history_placements.length === 0) return;

        let coordOutput = [];
        history.history_result.forEach(element => {
            let obj = {};
            let slotStr = '';
            obj['quantity'] = element.coords.length;

            element.coords.forEach(item => {
                slotStr += item.slot_name + ',';
            });
            obj['slotStr'] = slotStr.slice(0, -1);

            coordOutput.push(obj);
        });

        const request = await axios.post('/api/placement', {
            order_number: null,
            product_code: product.selected_product,
            placement: coordOutput,
            radius: radiusValue,
        });

        const { data } = request;

        if (data === 'success') {
            // dispatch(resetResultCoord());
            setResultCoords([]);
            dispatch(fetchPlacementResultData(product.selected_product));
            setIsSaveModal(false);
        } else {
            notification.error({
                message: 'error',
                description: 'data',
            });
        }
    };

    const onClickManualPlacement = () => {
        //수동배치를 수행할 data
        let data = history.history_result.filter(element => element.bin === bin);
        if (data.length === 0) {
            notification.error({
                message: 'No data.',
            });
            return;
        }
        dispatch(setManualPlacement(data));
        setIsManualPlacement(true);
    };
    const closeManualPlacement = () => {
        setIsManualPlacement(false);
    };
    const applyManualPlacement = result => {
        let pastResult = history.history_result;
        let data = pastResult.map(element =>
            element.bin === result[0].bin
                ? element.id === 1
                    ? { id: element.id, bin: element.bin, coords: result[0].coords }
                    : { id: element.id, bin: element.bin, coords: result[1].coords }
                : element,
        );

        select('#bin_' + bin + 'led1_chart').remove();
        select('#bin_' + bin + 'led2_chart').remove();
        select('#bin_' + bin + 'led_chart').remove();
        drawChart(result[0].coords, result[1].coords);

        setHistoryResult(data);
        setIsManualPlacement(false);
    };

    const onClickResult = () => {
        if (product.selected_product === '' || history.history_placements.length === 0) return;

        setResultCoords(getHistoryResultCoord(history));
        setIsResultModal(true);
    };

    const onClickSave = () => {
        if (product.selected_product === '' || history.history_placements.length === 0) return;

        // const children = getResultCoord(placement);

        setResultCoords(getHistoryResultCoord(history));
        setIsSaveModal(true);
    };

    const onCancelSaveModal = () => {
        setIsSaveModal(false);
    };

    const onCancelResultModal = () => {
        setIsResultModal(false);
    };

    return (
        <div className={styles.LEDLayout}>
            <div className={styles.LEDLayoutMiddle}>
                <div className={styles.LeftContents}>
                    <div className={styles.LeftTop}>
                        <div className={styles.title}>
                            bin
                            <Select
                                onChange={onChangeBin}
                                value={bin}
                                style={{ width: 80 }}
                                disabled={isBinSelectDisabled}
                            >
                                {selectBinList}
                            </Select>
                            배치
                        </div>

                        <Input
                            onChange={onChangeBin1}
                            className={styles.binInput}
                            addonBefore="bin1: "
                            value={bin1Value}
                            disabled={isDisabled}
                        />
                        <Input
                            onChange={onChangeBin2}
                            className={styles.binInput}
                            addonBefore="bin2: "
                            value={bin2Value}
                            disabled={isDisabled}
                        />

                        <div className={styles.subTitle}>Algorithm Selection</div>
                        <Radio.Group
                            className={styles.algorithmRadioStyle}
                            onChange={onChange}
                            value={algorithmValue}
                            disabled={isDisabled}
                        >
                            <Radio style={radioStyle} value={'2'}>
                                Energy algorithm with 2bins
                            </Radio>
                            <Radio style={radioStyle} value={'5'}>
                                Bar type
                            </Radio>
                            <Radio style={radioStyle} value={'3'}>
                                Nearest distance
                            </Radio>
                            <Radio style={radioStyle} value={'1'}>
                                Energy algorithm with1bin
                            </Radio>
                            <Radio style={radioStyle} value={'6'}>
                                superpixels
                            </Radio>
                        </Radio.Group>
                    </div>

                    <div className={styles.LeftBottom}>
                        {(algorithmValue === '2' || algorithmValue === '1') &&
                            radiusValue !== 0 &&
                            !isNaN(radiusValue) &&
                            radiusValue !== '' && (
                                <div>
                                    <Input
                                        onChange={onChangeRadius}
                                        className={styles.radiusInput}
                                        addonBefore="radius of local circle (default r):"
                                        value={radiusValue}
                                        disabled={isDisabled}
                                    />
                                </div>
                            )}
                        {(algorithmValue === '2' || algorithmValue === '1') &&
                            radiusResult !== 0 &&
                            radiusResult !== '' && (
                                <div className={styles.radiusResult}>{radiusResult}</div>
                            )}

                        <Button
                            loading={loading}
                            type="primary"
                            onClick={onClickPlacement}
                            className={styles.placementButton}
                            disabled={isDisabled}
                        >
                            배치실행
                        </Button>
                    </div>
                </div>

                {showResultScreen && (
                    <div className={styles.RightContents}>
                        <span className={styles.title}>Placement result</span>
                        <div className={styles.ChartContainer}>
                            <div className={styles.ResultChart}>
                                <div ref={led1_ref} className={styles.led1_dot_chart} />
                                <div ref={led2_ref} className={styles.led2_dot_chart} />
                                <div ref={led_ref} className={styles.led_dot_chart} />
                            </div>
                            {history.history_result.length > 0 &&
                                Array.isArray(history.history_result) &&
                                history.history_result.filter(element => element.bin === bin)
                                    .length > 0 && (
                                    <div className={styles.manualBTNLayout}>
                                        <Button
                                            type="primary"
                                            onClick={onClickManualPlacement}
                                            className={styles.manualButton}
                                            disabled={isDisabled}
                                        >
                                            수동보정
                                        </Button>
                                    </div>
                                )}
                        </div>

                        <div className={styles.ledResultLine}>{resultResult}</div>
                        <div className={styles.LEDLayoutBottom}>
                            {/* {parentBin === null && ( */}
                            {props.lastPlacement && (
                                <div>
                                    <Button
                                        // type="default"
                                        type="primary"
                                        onClick={onClickResult}
                                        className={styles.resultButton}
                                        icon="download"
                                    >
                                        See Result
                                    </Button>
                                    <Button
                                        // type="default"
                                        type="primary"
                                        onClick={onClickSave}
                                        className={styles.resultButton}
                                        icon="save"
                                    >
                                        Save Result
                                    </Button>
                                </div>
                            )}

                            <Button
                                type="primary"
                                onClick={onClickNewWindow}
                                className={styles.addButton}
                                // disabled={isNewWindow}
                                disabled={isDisabled}
                                icon="plus"
                            >
                                Additional Placement
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            {manual_placement.present.data.length !== 0 && (
                <ManualPlacementModal
                    data={manual_placement.present.data}
                    visible={isManualPlacement}
                    onCancel={closeManualPlacement}
                    onApply={applyManualPlacement}
                />
            )}
            <ConfirmModal
                title={'Save'}
                visible={isSaveModal}
                onConfirm={onSave}
                onCancel={onCancelSaveModal}
                content={resultCoords}
            />
            <ConfirmModal
                title={'Result'}
                visible={isResultModal}
                onConfirm={onCancelResultModal}
                onCancel={onCancelResultModal}
                content={resultCoords}
            />
        </div>
    );
};

export default HistoryPlacement;
