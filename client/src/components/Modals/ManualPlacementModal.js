import { Button, Modal } from 'antd';
import React, { useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './Modals.module.css';
import { ActionCreators } from 'redux-undo';
import { select } from 'd3-selection';
import { scaleLinear } from 'd3-scale';
import * as d3 from 'd3';
import { setManualPlacement } from '../../actions';

const ManualPlacementModal = props => {
    const manual_placement = useSelector(state => state.manual_placement);
    const [slot1, setSlot1] = useState('');
    const [slot2, setSlot2] = useState('');
    const [log, setLog] = useState([]);
    const dispatch = useDispatch();
    const led_ref1 = useRef(null);
    const led_ref2 = useRef(null);
    const led_ref = useRef(null);
    let today = new Date();

    const xMax = data => {
        try {
            return Math.max.apply(
                Math,
                data.map(i => {
                    return i.x;
                }),
            );
        } catch (e) {
            console.log(data);
        }
    };

    const xMin = data => {
        try {
            return Math.min.apply(
                Math,
                data.map(i => {
                    return i.x;
                }),
            );
        } catch (e) {
            console.log(data);
        }
    };

    const yMax = data => {
        try {
            return Math.max.apply(
                Math,
                data.map(i => {
                    return i.y;
                }),
            );
        } catch (e) {
            console.log(data);
        }
    };

    const yMin = data => {
        try {
            return Math.min.apply(
                Math,
                data.map(i => {
                    return i.y;
                }),
            );
        } catch (e) {
            console.log(data);
        }
    };

    const onCancel = () => {
        dispatch(ActionCreators.jumpToPast(0));
        dispatch(ActionCreators.clearHistory());
        props.onCancel();
    };

    const onSwitch = () => {
        if (slot1 === '' || slot2 === '') return;

        let data = props.data;
        let coords = data.map(element =>
            element.coords.map(item =>
                item.slot_name === slot1
                    ? data[1].coords.find(item => item.slot_name === slot2)
                    : item.slot_name === slot2
                    ? data[0].coords.find(item => item.slot_name === slot1)
                    : item,
            ),
        );

        data = data.map(element =>
            element.id === 1
                ? { id: element.id, bin: element.bin, coords: coords[0] }
                : { id: element.id, bin: element.bin, coords: coords[1] },
        );
        dispatch(setManualPlacement(data));
        setSlot1('');
        setSlot2('');
        drawCanvas(data);

        let temp_log = log;
        temp_log.push({
            timeStamp: today.toLocaleString(),
            log: '  Switch Slot1: ' + slot1 + '<-> Slot2: ' + slot2,
        });
        setLog(temp_log);
    };

    const onUndo = () => {
        if (manual_placement.past.length === 1) return;

        let pastData = manual_placement.past[manual_placement.past.length - 1].data;

        //switch slot
        let arr_past_slot1 = pastData[0].coords.map(a => a.slot_name);
        let arr_past_slot2 = pastData[1].coords.map(a => a.slot_name);
        let arr_slot1 = props.data[0].coords.map(a => a.slot_name);
        let arr_slot2 = props.data[1].coords.map(a => a.slot_name);
        let slot1 = arr_slot1.filter(x => !arr_past_slot1.includes(x));
        let slot2 = arr_slot2.filter(x => !arr_past_slot2.includes(x));

        drawCanvas(pastData);
        let temp_log = log;
        temp_log.push({
            timeStamp: today.toLocaleString(),
            log: '  Undo Slot1: ' + slot1 + '<-> Slot2: ' + slot2,
        });

        setLog(temp_log);
        dispatch(ActionCreators.undo());
    };

    const onReset = () => {
        if (manual_placement.past.length === 1) return;

        const data = manual_placement.past[1].data;
        dispatch(ActionCreators.jumpToPast(1));
        drawCanvas(data);

        let temp_log = log;
        temp_log.push({ timeStamp: today.toLocaleString(), log: '  Reset' });
        setLog(temp_log);
    };

    const onApply = () => {
        props.onApply(props.data);
        onCancel();
    };

    const drawCanvas = data => {
        if (data.length === 0) return;

        let color = ['green', 'red'];
        let i = 0;

        select('#all_svg').remove();
        select('#svg1').remove();
        select('#svg2').remove();

        //led
        var all_led_xScale = scaleLinear()
            .domain([
                xMin(data[0].coords) < xMin(data[1].coords)
                    ? xMin(data[0].coords)
                    : xMin(data[1].coords),
                xMax(data[0].coords) > xMax(data[1].coords)
                    ? xMax(data[0].coords)
                    : xMax(data[1].coords),
            ]) // input
            .range([100, 900]); // output

        var all_led_yScale = scaleLinear()
            .domain([
                yMin(data[0].coords) < yMin(data[1].coords)
                    ? yMin(data[0].coords)
                    : yMin(data[1].coords),
                yMax(data[0].coords) > yMax(data[1].coords)
                    ? yMax(data[0].coords)
                    : yMax(data[1].coords),
            ]) // input
            .range([100, 900]); // output

        let all_transform;

        var all_svg = select(led_ref.current)
            .append('svg') //캔버스영역
            .attr('id', 'all_svg')
            .attr('class', styles.drawSgv)
            .attr('viewBox', '0 0 1000 1000');

        const all_g = all_svg.append('g');

        all_svg
            .append('g')
            .attr('class', 'x axis')
            .attr('transform', 'translate(0, 0)')
            .attr('opacity', 0)
            .call(d3.axisBottom(all_led_xScale))
            .append('g')
            .attr('class', 'y axis')
            .attr('transform', 'translate(0, 0)')
            .attr('opacity', 0)
            .call(d3.axisRight(all_led_yScale));

        all_g
            .append('g')
            .selectAll('.dot1')
            .data(data[0].coords)
            .enter()
            .append('circle')
            .attr('id', d => d.slot_name)
            .attr('class', 'dot1')
            .attr('cx', d => all_led_xScale(d.x))
            .attr('cy', d => all_led_yScale(d.y))
            .attr('r', 7)
            .attr('fill', color[0])
            .attr('');

        all_g
            .append('g')
            .selectAll('.dot2')
            .data(data[1].coords)
            .enter()
            .append('circle')
            .attr('id', d => d.slot_name)
            .attr('class', 'dot2')
            .attr('cx', d => all_led_xScale(d.x))
            .attr('cy', d => all_led_yScale(d.y))
            .attr('r', 7)
            .attr('fill', color[1]);

        all_svg.call(
            d3.zoom().on('zoom', e => {
                all_g.attr('transform', (all_transform = e.transform));
            }),
        );

        data.map(element => {
            let ref = null;

            //led
            var led_xScale = scaleLinear()
                .domain([xMin(element.coords), xMax(element.coords)]) // input
                .range([100, 900]); // output

            var led_yScale = scaleLinear()
                .domain([yMin(element.coords), yMax(element.coords)]) // input
                .range([100, 900]); // output

            if (element.id === 1) {
                ref = led_ref1;
            } else {
                ref = led_ref2;
            }

            let transform;
            var svg = select(ref.current)
                .append('svg') //캔버스영역
                .attr('id', 'svg' + element.id)
                .attr('class', styles.drawSgv)
                .attr('viewBox', '0 0 1000 1000');

            const g = svg.append('g');

            g.append('g')
                .attr('class', 'x axis')
                .attr('transform', 'translate(0, 0)')
                .attr('opacity', 0)
                .call(d3.axisBottom(led_xScale))
                .append('g')
                .attr('class', 'y axis')
                .attr('transform', 'translate(0, 0)')
                .attr('opacity', 0)
                .call(d3.axisRight(led_yScale));

            let points = null;
            if (element.id === 1) {
                points = g
                    .selectAll('dot1')
                    .data(element.coords)
                    .enter()
                    .append('circle')
                    .attr('class', d => d.slot_name)
                    .attr('cx', d => led_xScale(d.x))
                    .attr('cy', d => led_yScale(d.y))
                    .attr('r', 7)
                    .attr('fill', color[i]);

                points.on('click', (d, i) => {
                    g.selectAll('circle').each(function (d, j) {
                        if (d.slot_name !== i.slot_name) d3.select(this).style('stroke', 'none');
                    });

                    all_g.selectAll('.dot1').each(function (e, j) {
                        if (i.slot_name === e.slot_name) {
                            var item = document.getElementById(i.slot_name);
                            if (item.style.stroke === 'black') {
                                item.style.stroke = 'none';
                                item.style.strokeWidth = 'none';
                                setSlot1('');
                            } else {
                                item.style.stroke = 'black';
                                item.style.strokeWidth = '5px';
                                setSlot1(i.slot_name);
                            }
                        } else {
                            d3.select(this).style('stroke', 'none');
                        }
                    });

                    var con = document.getElementsByClassName(i.slot_name);
                    for (let item of con) {
                        if (item.style.stroke === 'black') {
                            item.style.stroke = 'none';
                            item.style.strokeWidth = 'none';
                            setSlot1('');
                        } else {
                            item.style.stroke = 'black';
                            item.style.strokeWidth = '5px';
                            setSlot1(i.slot_name);
                        }
                    }
                });
            } else {
                points = g
                    .selectAll('dot2')
                    .data(element.coords)
                    .enter()
                    .append('circle')
                    .attr('class', d => d.slot_name)
                    .attr('cx', d => led_xScale(d.x))
                    .attr('cy', d => led_yScale(d.y))
                    .attr('r', 7)
                    .attr('fill', color[i]);

                points.on('click', (d, i) => {
                    g.selectAll('circle').each(function (d, j) {
                        if (d.slot_name !== i.slot_name) d3.select(this).style('stroke', 'none');
                    });

                    all_g.selectAll('.dot2').each(function (e, j) {
                        if (i.slot_name === e.slot_name) {
                            var item = document.getElementById(i.slot_name);
                            if (item.style.stroke === 'black') {
                                item.style.stroke = 'none';
                                item.style.strokeWidth = 'none';
                                setSlot2('');
                            } else {
                                item.style.stroke = 'black';
                                item.style.strokeWidth = '5px';
                                setSlot2(i.slot_name);
                            }
                        } else {
                            d3.select(this).style('stroke', 'none');
                        }
                    });

                    var con = document.getElementsByClassName(i.slot_name);
                    for (let item of con) {
                        if (item.style.stroke === 'black') {
                            item.style.stroke = 'none';
                            item.style.strokeWidth = 'none';
                            setSlot2('');
                        } else {
                            item.style.stroke = 'black';
                            item.style.strokeWidth = '5px';
                            setSlot2(i.slot_name);
                        }
                    }
                });
            }
            svg.call(
                d3.zoom().on('zoom', e => {
                    g.attr('transform', (transform = e.transform));
                }),
            );

            i++;
        });
    };

    return (
        <Modal
            centered
            footer={null}
            closable={false}
            onCancel={onCancel}
            title="Manual Placement"
            visible={props.visible}
            width="75%"
        >
            <div className={styles.topLayout}>
                <div className={styles.targetLayout}>
                    <div className={styles.manualPlacementTitle}>Switch Target</div>
                    <div className={styles.slotLabel}>
                        From: {slot1} To: {slot2}
                    </div>
                </div>
                <div className={styles.buttonLayout}>
                    <div className="actionButtons">
                        <Button className={styles.manualPlacementButton} onClick={onReset}>
                            Reset
                        </Button>
                        <Button className={styles.manualPlacementButton} onClick={onUndo}>
                            Undo
                        </Button>
                        <Button className={styles.manualPlacementButton} onClick={onSwitch}>
                            Switch
                        </Button>
                    </div>
                    <div className="confirmButtons">
                        <Button className={styles.manualPlacementButton} onClick={onCancel}>
                            Cancel
                        </Button>
                        <Button className={styles.manualPlacementButton} onClick={onApply}>
                            Apply
                        </Button>
                    </div>
                </div>
            </div>
            <div className={styles.rowLayout}>
                <div
                    ref={el => {
                        led_ref1.current = el;
                    }}
                    className={styles.drawBox}
                ></div>
                <div
                    ref={el => {
                        led_ref2.current = el;
                    }}
                    className={styles.drawBox}
                ></div>
                <div
                    ref={el => {
                        if (led_ref.current === null) {
                            led_ref.current = el;
                            drawCanvas(props.data);
                        }
                    }}
                    className={styles.drawBox}
                ></div>
            </div>
            <div className={styles.logFrame}>
                {log.map(element => {
                    return (
                        <div className={styles.logBox}>
                            <b>[ {element.timeStamp} ]</b>
                            {element.log}
                        </div>
                    );
                })}
            </div>
        </Modal>
    );
};

export default ManualPlacementModal;
