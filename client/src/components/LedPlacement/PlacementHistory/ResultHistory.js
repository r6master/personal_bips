import React, { useState, useRef, useEffect } from 'react';
import styles from '../LedPlacement.module.css';
import { select } from 'd3-selection';
import { scaleLinear } from 'd3-scale';
import * as d3 from 'd3';
import { useSelector } from 'react-redux';
import { Button } from 'antd';
import getResultCoord from '../../../utils/getResultCoord';
import ConfirmModal from '../../Common/ConfirmModal';
import LEDPlacementByProduct from '../Placement';
import HistoryPlacement from './HistoryPlacement';

const ResultHistory = props => {
    const [resultResult, setResultResult] = useState([]);
    const [isResultModal, setIsResultModal] = useState(false);
    const [isPlacement, setIsPlacement] = useState(false);
    const [resultCoords, setResultCoords] = useState([]);
    const product = useSelector(state => state.product);
    const placement = useSelector(state => state.placement);
    const history = useSelector(state => state.history);
    const inputEl = useRef([]);
    const resultRef = useRef(null);
    var led_xScale = null;
    var led_yScale = null;
    var led_result_svg = null;

    useEffect(() => {
        setIsPlacement(false);
    }, [placement.placement_result_coord]);

    useEffect(() => {
        if (props.data === null) return;

        select('#led_chart').remove();

        var margin = { top: 18, right: 0, bottom: 0, left: 18 },
            width = 150 - margin.left - margin.right,
            height = 150 - margin.top - margin.bottom;

        //led
        led_xScale = scaleLinear()
            .domain([
                parseInt(xMin(props.data[props.data.length - 1].coord)),
                parseInt(xMax(props.data[props.data.length - 1].coord)),
            ]) // input
            .range([0, width]); // output

        led_yScale = scaleLinear()
            .domain([
                yMin(props.data[props.data.length - 1].coord),
                yMax(props.data[props.data.length - 1].coord),
            ]) // input
            .range([0, height]); // output

        led_result_svg = select(resultRef.current)
            .append('svg')
            .attr('id', 'led_chart')
            .attr('width', 180)
            .attr('height', 180)
            .append('g')
            .attr('transform', 'translate(' + margin.left + ',' + margin.top + ')');

        led_result_svg
            .append('g')
            .attr('class', 'x axis')
            .attr('transform', 'translate(-10, 0)')
            .attr('opacity', 0)
            .call(d3.axisTop(led_xScale))
            .append('g')
            .attr('class', 'y axis')
            .attr('transform', 'translate(0, 0)')
            .attr('opacity', 0)
            .call(d3.axisRight(led_yScale));

        let resultStr = [];
        for (let i = 0; i < props.data.length; i++) {
            select('#led_chart' + i).remove();

            var led_svg = select(inputEl.current[i])
                .append('svg')
                .attr('id', 'led_chart' + i)
                .attr('width', 180)
                .attr('height', 180)
                .append('g')
                .attr('transform', 'translate(' + margin.left + ',' + margin.top + ')');

            led_svg
                .append('g')
                .attr('class', 'x axis')
                .attr('transform', 'translate(-10, 0)')
                .attr('opacity', 0)
                .call(d3.axisTop(led_xScale))
                .append('g')
                .attr('class', 'y axis')
                .attr('transform', 'translate(0, 0)')
                .attr('opacity', 0)
                .call(d3.axisRight(led_yScale));

            drawChart(led_svg, props.data[i], i);
            resultStr.push(
                <div className={styles.resultViewResult} key={i}>
                    <br />
                    {'[' + props.data[i].quntity + ']   ' + props.data[i].slot}
                </div>,
            );
        }
        setResultResult(resultStr);
        // setResultCoords(getResultCoord(placement));
        return () => {};
    }, [props.data, placement]);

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

    const drawChart = (led_svg, coords1, count) => {
        let color = ['FF0000', '2F9D27', '5F00FF', '998A00', '00D8FF', 'ffffff'];
        let randomColor = Math.round(Math.random() * 0xffffff).toString(16);

        led_svg
            .selectAll('.dot')
            .data(coords1.coord)
            .enter()
            .append('circle') // Uses the enter().append() method
            .attr('class', 'led1_dot') // Assign a class for styling
            .style('fill', '#' + (count < 6 ? color[count] : randomColor))
            .attr('cx', function (d, i) {
                // console.log('cx', d);
                return led_xScale(d.x);
            })
            .attr('cy', function (d) {
                return led_yScale(d.y);
                // return led_xScale(d.y);
            })
            .attr('r', 2);
        drawResultChart(coords1.coord, count < 6 ? color[count] : randomColor);
    };

    const drawResultChart = (coordsResult, color) => {
        led_result_svg
            .selectAll('.dot')
            .data(coordsResult)
            .enter()
            .append('circle') // Uses the enter().append() method
            .attr('class', 'led1_dot') // Assign a class for styling
            .style('fill', '#' + color)
            .attr('cx', function (d, i) {
                return led_xScale(d.x);
            })
            .attr('cy', function (d) {
                return led_yScale(d.y);
            })
            .attr('r', 2);
    };

    const onClickResult = () => {
        if (product.selected_product === '' || placement.led_placements.length === 0) return;

        // setResultCoords(getResultCoord(placement));
        setIsResultModal(true);
    };

    const onCancelResultModal = () => {
        setIsResultModal(false);
    };

    const onClickPlacement = () => {
        setIsPlacement(true);
    };

    return (
        <div className={styles.resultView}>
            <span className={styles.title}>Placement Result</span>
            <span className={styles.subTitle}>{`bin : ${placement.bin_list}`}</span>
            <div ref={resultRef} className={styles.resultViewChart}></div>
            <div className={styles.resultViewChartFrame}>
                {props.data.map((v, i) => {
                    return (
                        <div
                            key={v.slot.slice(0, 10)}
                            className={styles.resultViewChart}
                            ref={el => (inputEl.current[i] = el)}
                        ></div>
                    );
                })}
            </div>
            {/* <div className={styles.resultViewResultFrame}>{resultCoords}</div> */}
            <div className={styles.resultViewResultFrame}>{resultResult}</div>
            <div className={styles.historyPlacementButtons}>
                {' '}
                <Button
                    type="primary"
                    onClick={onClickResult}
                    className={styles.resultButton}
                    icon="download"
                >
                    See Result
                </Button>
                <Button
                    type="primary"
                    onClick={onClickPlacement}
                    className={styles.resultButton}
                    icon="plus"
                >
                    Additional Placement
                </Button>
            </div>
            <ConfirmModal
                title={'Result'}
                visible={isResultModal}
                onConfirm={onCancelResultModal}
                onCancel={onCancelResultModal}
                // content={resultCoords}
                content={resultResult}
            />
            {isPlacement
                ? history.history_placements.map((item, index, { length }) => {
                      if (index + 1 !== length) {
                          return <HistoryPlacement key={index} />;
                      } else {
                          return <HistoryPlacement lastPlacement={true} key={index} />;
                      }
                  })
                : null}
        </div>
    );
};

export default ResultHistory;
