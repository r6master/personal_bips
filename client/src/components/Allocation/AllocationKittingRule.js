import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';
import styles from './Allocation.module.css';
import { groupBy } from '../../utils/groupBy';
import { getUnitKR } from '../../utils/getDataConvert';

const AllocationKittingRule = props => {
    const svgRef = useRef(null);

    const kKitting = {
        widthCount: 4,
        heightCount: 4,
        data: [
            {
                colorCode: 'D',
                width: 0,
                height: 0,
            },
            {
                colorCode: 'E',
                width: 1,
                height: 0,
            },
            {
                colorCode: 'F',
                width: 2,
                height: 0,
            },
            {
                colorCode: 'G',
                width: 3,
                height: 0,
            },
            {
                colorCode: '9',
                width: 0,
                height: 1,
            },
            {
                colorCode: 'A',
                width: 1,
                height: 1,
            },
            {
                colorCode: 'B',
                width: 2,
                height: 1,
            },
            {
                colorCode: 'C',
                width: 3,
                height: 1,
            },
            {
                colorCode: '5',
                width: 0,
                height: 2,
            },
            {
                colorCode: '6',
                width: 1,
                height: 2,
            },
            {
                colorCode: '7',
                width: 2,
                height: 2,
            },
            {
                colorCode: '8',
                width: 3,
                height: 2,
            },
            {
                colorCode: '1',
                width: 0,
                height: 3,
            },
            {
                colorCode: '2',
                width: 1,
                height: 3,
            },
            {
                colorCode: '3',
                width: 2,
                height: 3,
            },
            {
                colorCode: '4',
                width: 3,
                height: 3,
            },
        ],
    };
    const sKitting = {
        widthCount: 4,
        heightCount: 4,
        data: [
            {
                colorCode: 'E',
                width: 0,
                height: 0,
            },
            {
                colorCode: '',
                width: 1,
                height: 0,
            },
            {
                colorCode: '',
                width: 2,
                height: 0,
            },
            {
                colorCode: 'F',
                width: 3,
                height: 0,
            },
            {
                colorCode: '',
                width: 0,
                height: 1,
            },
            {
                colorCode: 'A',
                width: 1,
                height: 1,
            },
            {
                colorCode: 'B',
                width: 2,
                height: 1,
            },
            {
                colorCode: '',
                width: 3,
                height: 1,
            },
            {
                colorCode: '',
                width: 0,
                height: 2,
            },
            {
                colorCode: 'D',
                width: 1,
                height: 2,
            },
            {
                colorCode: 'C',
                width: 2,
                height: 2,
            },
            {
                colorCode: '',
                width: 3,
                height: 2,
            },
            {
                colorCode: 'H',
                width: 0,
                height: 3,
            },
            {
                colorCode: '',
                width: 1,
                height: 3,
            },
            {
                colorCode: '',
                width: 2,
                height: 3,
            },
            {
                colorCode: 'G',
                width: 3,
                height: 3,
            },
        ],
    };
    const k2Kitting = {
        widthCount: 3,
        heightCount: 3,
        data: [
            {
                colorCode: 'Y',
                width: 0,
                height: 0,
            },
            {
                colorCode: '',
                width: 1,
                height: 0,
            },
            {
                colorCode: 'Z',
                width: 2,
                height: 0,
            },
            {
                colorCode: '',
                width: 0,
                height: 1,
            },
            {
                colorCode: 'V',
                width: 1,
                height: 1,
            },
            {
                colorCode: '',
                width: 2,
                height: 1,
            },
            {
                colorCode: 'W',
                width: 0,
                height: 2,
            },
            {
                colorCode: '',
                width: 1,
                height: 2,
            },
            {
                colorCode: 'X',
                width: 2,
                height: 2,
            },
        ],
    };
    const mKitting = {
        widthCount: 2,
        heightCount: 2,
        data: [
            {
                colorCode: '6',
                width: 0,
                height: 0,
            },
            {
                colorCode: '7',
                width: 1,
                height: 0,
            },
            {
                colorCode: '9',
                width: 0,
                height: 1,
            },
            {
                colorCode: '8',
                width: 1,
                height: 1,
            },
        ],
    };
    const yKitting = {
        data: [
            {
                colorCode: 'S',
                width: 0,
                height: 0,
            },
            {
                colorCode: 'T',
                width: 1,
                height: 0,
            },
            {
                colorCode: 'R',
                width: 0,
                height: 1,
            },
            {
                colorCode: 'U',
                width: 1,
                height: 1,
            },
            {
                colorCode: 'N',
                width: 2,
                height: 1,
            },
            {
                colorCode: 'Q',
                width: 0,
                height: 2,
            },
            {
                colorCode: 'P',
                width: 1,
                height: 2,
            },
        ],
    };
    const lKitting = {
        widthCount: 3,
        heightCount: 2,
        data: [
            {
                colorCode: '5',
                width: 0,
                height: 0,
            },
            {
                colorCode: '3',
                width: 1,
                height: 0,
            },
            {
                colorCode: '1',
                width: 2,
                height: 0,
            },
            {
                colorCode: '6',
                width: 0,
                height: 1,
            },
            {
                colorCode: '4',
                width: 1,
                height: 1,
            },
            {
                colorCode: '2',
                width: 2,
                height: 1,
            },
        ],
    };

    useEffect(() => {
        d3.select(svgRef.current).selectAll('*').remove();

        let kittingGroups = groupBy(props.data, element => element.kitting_rule);

        var margin = { top: 10, right: 0, bottom: 0, left: 10 };

        var svg = d3
            .select(svgRef.current)
            .append('svg')
            .attr('width', 1000 * groupBy(props.data, element => element.kitting_rule && element.vf).size)
            .attr('height', 1000 * groupBy(props.data, element => element.kitting_rule && element.flux ).size)
            .append('g')
            .attr('transform', 'translate(' + margin.left + ',' + margin.top + ')');

        let kittingCount = 0;
        let lastHeight = 0;
        kittingGroups.forEach(element => {
            let h = 0;
            let lastH = 0;
            if(h === 0)
                lastH = lastHeight;
            
            groupBy(element, el => el.flux).forEach(item => {
                let w = 0;
                groupBy(item, it => it.vf).forEach(vf => {
                    if (vf[0].kitting_rule === 'K') {
                        let intervalWidth = w * 350;
                        let intervalHeight = h * 350 + 500 * kittingCount + lastH;
                        
                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 0 + intervalWidth)
                            .attr('y', 170 + intervalHeight)
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(vf[0].flux);
                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 170 + intervalWidth)
                            .attr('y', 0 + intervalHeight)
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(vf[0].vf);

                        for (let i = 0; i < kKitting.widthCount; i++) {
                            for (let j = 0; j < kKitting.heightCount; j++) {
                                let id = kKitting.data.find(
                                    wh => wh.width === i && wh.height === j,
                                ).colorCode;
                                svg.append('rect')
                                    .attr('id', id)
                                    .attr('x', 10 + 80 * i + intervalWidth)
                                    .attr('y', 10 + 80 * j + intervalHeight)
                                    .attr('width', '80')
                                    .attr('height', '80')
                                    .attr('fill', 'none') //내부색
                                    .attr('stroke', 'black') //테두리색
                                    .attr('stroke-width', '1') //테두리 두께
                                    .attr('opacity', '1'); //불투명도

                                svg.append('text')
                                    .style('text-anchor', 'middle')
                                    .attr('x', 50 + 80 * i + intervalWidth)
                                    .attr('y', 55 + 80 * j + intervalHeight)
                                    .attr('xlink:href', '#' + id) //place the ID of the path here
                                    .attr('startOffset', '50%') //place the text halfway on the arc
                                    .text(function () {
                                        let result =
                                            vf.find(c => c.color === id) === undefined
                                                ? 0
                                                : vf.find(c => c.color === id).quantity;
                                        if (id === '') result = '';
                                        return result === '' ? '' : getUnitKR(result);
                                    });

                                    lastHeight = intervalHeight;
                            }
                        }
                    } else if (vf[0].kitting_rule === 'S') {
                        let intervalWidth = w * 350;
                        let intervalHeight = h * 350 + 500 * kittingCount+ lastH;
                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 0 + intervalWidth)
                            .attr('y', 170 + intervalHeight)
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(vf[0].flux);
                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 170 + intervalWidth)
                            .attr('y', 0 + intervalHeight)
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(vf[0].vf);

                        for (let i = 0; i < sKitting.widthCount; i++) {
                            for (let j = 0; j < sKitting.heightCount; j++) {
                                let id = sKitting.data.find(
                                    wh => wh.width === i && wh.height === j,
                                ).colorCode;
                                svg.append('rect')
                                    .attr('id', id)
                                    .attr('x', 10 + 80 * i + intervalWidth)
                                    .attr('y', 10 + 80 * j + intervalHeight)
                                    .attr('width', '80')
                                    .attr('height', '80')
                                    .attr('fill', 'none') //내부색
                                    .attr('stroke', 'black') //테두리색
                                    .attr('stroke-width', '1') //테두리 두께
                                    .attr('opacity', '1'); //불투명도

                                svg.append('text')
                                    .style('text-anchor', 'middle')
                                    .attr('x', 50 + 80 * i + intervalWidth)
                                    .attr('y', 55 + 80 * j + intervalHeight)
                                    .attr('xlink:href', '#' + id) //place the ID of the path here
                                    .attr('startOffset', '50%') //place the text halfway on the arc
                                    .text(function () {
                                        let result =
                                            vf.find(c => c.color === id) === undefined
                                                ? 0
                                                : vf.find(c => c.color === id).quantity;

                                        if (id === '') result = '';
                                        return result === '' ? '' : getUnitKR(result);
                                    });

                                    lastHeight = intervalHeight;
                            }
                        }
                    } else if (vf[0].kitting_rule === 'K2') {
                        let intervalWidth = w * 300;
                        let intervalHeight = h * 300 + 500 * kittingCount+ lastH;
                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 0 + intervalWidth)
                            .attr('y', 130 + intervalHeight)
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(vf[0].flux);
                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 130 + intervalWidth)
                            .attr('y', 0 + intervalHeight)
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(vf[0].vf);

                        for (let i = 0; i < k2Kitting.widthCount; i++) {
                            for (let j = 0; j < k2Kitting.heightCount; j++) {
                                let id = k2Kitting.data.find(
                                    wh => wh.width === i && wh.height === j,
                                ).colorCode;
                                svg.append('rect')
                                    .attr('id', id)
                                    .attr('x', 10 + 80 * i + intervalWidth)
                                    .attr('y', 10 + 80 * j + intervalHeight)
                                    .attr('width', '80')
                                    .attr('height', '80')
                                    .attr('fill', 'none') //내부색
                                    .attr('stroke', 'black') //테두리색
                                    .attr('stroke-width', '1') //테두리 두께
                                    .attr('opacity', '1'); //불투명도

                                svg.append('text')
                                    .style('text-anchor', 'middle')
                                    .attr('x', 50 + 80 * i + intervalWidth)
                                    .attr('y', 55 + 80 * j + intervalHeight)
                                    .attr('xlink:href', '#' + id) //place the ID of the path here
                                    .attr('startOffset', '50%') //place the text halfway on the arc
                                    .text(function () {
                                        let result =
                                            vf.find(c => c.color === id) === undefined
                                                ? 0
                                                : vf.find(c => c.color === id).quantity;

                                        if (id === '') result = '';
                                        return result === '' ? '' : getUnitKR(result);
                                    });

                                    lastHeight = intervalHeight;
                            }
                        }
                    } else if (vf[0].kitting_rule === 'M') {
                        let intervalWidth = w * 250;
                        let intervalHeight = h * 250 + 500 * kittingCount + lastH;
                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 0 + intervalWidth)
                            .attr('y', 110 + intervalHeight)
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(vf[0].flux);
                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 110 + intervalWidth)
                            .attr('y', 0 + intervalHeight)
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(vf[0].vf);

                        for (let i = 0; i < mKitting.widthCount; i++) {
                            for (let j = 0; j < mKitting.heightCount; j++) {
                                let id = mKitting.data.find(
                                    wh => wh.width === i && wh.height === j,
                                ).colorCode;
                                svg.append('rect')
                                    .attr('id', id)
                                    .attr('x', 10 + 100 * i + intervalWidth)
                                    .attr('y', 10 + 100 * j + intervalHeight)
                                    .attr('width', '100')
                                    .attr('height', '100')
                                    .attr('fill', 'none') //내부색
                                    .attr('stroke', 'black') //테두리색
                                    .attr('stroke-width', '1') //테두리 두께
                                    .attr('opacity', '1'); //불투명도

                                svg.append('text')
                                    .style('text-anchor', 'middle')
                                    .attr('x', 60 + 100 * i + intervalWidth)
                                    .attr('y', 65 + 100 * j + intervalHeight)
                                    .attr('xlink:href', '#' + id) //place the ID of the path here
                                    .attr('startOffset', '50%') //place the text halfway on the arc
                                    .text(function () {
                                        let result =
                                            vf.find(c => c.color === id) === undefined
                                                ? 0
                                                : vf.find(c => c.color === id).quantity;

                                        if (id === '') result = '';
                                        return result === '' ? '' : getUnitKR(result);
                                    });

                                    lastHeight = intervalHeight;
                            }
                        }
                    } else if (vf[0].kitting_rule === 'Y') {
                        let intervalWidth = w * 350;
                        let intervalHeight = h * 200 + 500 * kittingCount+ lastH;

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 0 + intervalWidth)
                            .attr('y', 140 + intervalHeight)
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(vf[0].flux);
                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 160 + intervalWidth)
                            .attr('y', 50 + intervalHeight)
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(vf[0].vf);

                        for (let i = 0; i < 2; i++) {
                            for (let j = 0; j < 2; j++) {
                                let id = yKitting.data.find(
                                    wh => wh.width === i && wh.height === i * 2,
                                ).colorCode;

                                svg.append('rect')
                                    .attr('id', id)
                                    .attr('x', 10 + 150 * i + intervalWidth)
                                    .attr('y', 10 + 50 + j * 100 + intervalHeight)
                                    .attr('width', '150')
                                    .attr('height', '50')
                                    .attr('fill', 'none') //내부색
                                    .attr('stroke', 'black') //테두리색
                                    .attr('stroke-width', '1') //테두리 두께
                                    .attr('opacity', '1'); //불투명도

                                svg.append('text')
                                    .style('text-anchor', 'middle')
                                    .attr('x', 85 + 150 * i + intervalWidth)
                                    .attr('y', 40 + 50 + j * 100 + intervalHeight)
                                    .attr('xlink:href', '#' + 'id') //place the ID of the path here
                                    .attr('startOffset', '50%') //place the text halfway on the arc
                                    .text(function () {
                                        let result =
                                            vf.find(c => c.color === id) === undefined
                                                ? 0
                                                : vf.find(c => c.color === id).quantity;

                                        if (id === '') result = '';
                                        return result === '' ? '' : getUnitKR(result);
                                    });

                                    lastHeight = intervalHeight;
                            }
                        }

                        for (let i = 0; i < 3; i++) {
                            let id = yKitting.data.find(
                                wh => wh.width === i && wh.height === 1,
                            ).colorCode;
                            svg.append('rect')
                                .attr('id', 'id')
                                .attr('x', 10 + 100 * i + intervalWidth)
                                .attr('y', 10 + 100 + intervalHeight)
                                .attr('width', '100')
                                .attr('height', '50')
                                .attr('fill', 'none') //내부색
                                .attr('stroke', 'black') //테두리색
                                .attr('stroke-width', '1') //테두리 두께
                                .attr('opacity', '1'); //불투명도

                            svg.append('text')
                                .style('text-anchor', 'middle')
                                .attr('x', 60 + 100 * i + intervalWidth)
                                .attr('y', 40 + 100 + intervalHeight)
                                .attr('xlink:href', '#' + id) //place the ID of the path here
                                .attr('startOffset', '50%') //place the text halfway on the arc
                                .text(function () {
                                    let result =
                                        vf.find(c => c.color === id) === undefined
                                            ? 0
                                            : vf.find(c => c.color === id).quantity;

                                    if (id === '') result = '';
                                    return result === '' ? '' : getUnitKR(result);
                                });
                        }
                    } else if (vf[0].kitting_rule === 'L') {
                        let intervalWidth = w * 350;
                        let intervalHeight = h * 250 + 500 * kittingCount+ lastH;
                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 0 + intervalWidth)
                            .attr('y', 110 + intervalHeight)
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(vf[0].flux);
                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 160 + intervalWidth)
                            .attr('y', 0 + intervalHeight)
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(vf[0].vf);

                        for (let i = 0; i < lKitting.widthCount; i++) {
                            for (let j = 0; j < lKitting.heightCount; j++) {
                                let id = lKitting.data.find(
                                    wh => wh.width === i && wh.height === j,
                                ).colorCode;
                                svg.append('rect')
                                    .attr('id', id)
                                    .attr('x', 10 + 100 * i + intervalWidth)
                                    .attr('y', 10 + 100 * j + intervalHeight)
                                    .attr('width', '100')
                                    .attr('height', '100')
                                    .attr('fill', 'none') //내부색
                                    .attr('stroke', 'black') //테두리색
                                    .attr('stroke-width', '1') //테두리 두께
                                    .attr('opacity', '1'); //불투명도

                                svg.append('text')
                                    .style('text-anchor', 'middle')
                                    .attr('x', 60 + 100 * i + intervalWidth)
                                    .attr('y', 65 + 100 * j + intervalHeight)
                                    .attr('xlink:href', '#' + id) //place the ID of the path here
                                    .attr('startOffset', '50%') //place the text halfway on the arc
                                    .text(function () {
                                        let result =
                                            vf.find(c => c.color === id) === undefined
                                                ? 0
                                                : vf.find(c => c.color === id).quantity;

                                        if (id === '') result = '';
                                        return result === '' ? '' : getUnitKR(result);
                                    });

                                    lastHeight = intervalHeight;
                            }
                        }
                    } else if (vf[0].kitting_rule === 'H') {
                        let intervalWidth = w * 450;
                        let intervalHeight = h * 530 + 500 * kittingCount+ lastH;
                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 0 + intervalWidth)
                            .attr('y', 250 + intervalHeight)
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(vf[0].flux);
                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 210 + intervalWidth)
                            .attr('y', 0 + intervalHeight)
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(vf[0].vf);

                        svg.append('rect')
                            .attr('id', '5')
                            .attr('x', 10 + intervalWidth)
                            .attr('y', 10 + intervalHeight)
                            .attr('width', '160')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 90 + intervalWidth)
                            .attr('y', 55 + intervalHeight)
                            .attr('xlink:href', '#5') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(function () {
                                let result =
                                    vf.find(c => c.color === 5) === undefined
                                        ? 0
                                        : vf.find(c => c.color === 5).quantity;
                                return getUnitKR(result);
                            });

                        svg.append('rect')
                            .attr('id', '3')
                            .attr('x', 10 + 160 + intervalWidth)
                            .attr('y', 10 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 50 + 160 + intervalWidth)
                            .attr('y', 55 + intervalHeight)
                            .attr('xlink:href', '#3') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(function () {
                                let result =
                                    vf.find(c => c.color === 3) === undefined
                                        ? 0
                                        : vf.find(c => c.color === 3).quantity;

                                return getUnitKR(result);
                            });

                        svg.append('rect')
                            .attr('id', '1')
                            .attr('x', 10 + 240 + intervalWidth)
                            .attr('y', 10 + intervalHeight)
                            .attr('width', '160')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 90 + 240 + intervalWidth)
                            .attr('y', 55 + intervalHeight)
                            .attr('xlink:href', '#1') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(function () {
                                let result =
                                    vf.find(c => c.color === 1) === undefined
                                        ? 0
                                        : vf.find(c => c.color === 1).quantity;

                                return getUnitKR(result);
                            });

                        svg.append('rect')
                            .attr('id', '')
                            .attr('x', 10 + intervalWidth)
                            .attr('y', 10 + 80 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 70 + intervalWidth)
                            .attr('y', 100 + 80 + intervalHeight)
                            .attr('xlink:href', '#') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text('');

                        svg.append('rect')
                            .attr('id', 'T')
                            .attr('x', 10 + 80 + intervalWidth)
                            .attr('y', 10 + 80 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '160')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 50 + 80 + intervalWidth)
                            .attr('y', 100 + 80 + intervalHeight)
                            .attr('xlink:href', '#T') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(function () {
                                let result =
                                    vf.find(c => c.color === 'T') === undefined
                                        ? 0
                                        : vf.find(c => c.color === 'T').quantity;

                                return getUnitKR(result);
                            });

                        svg.append('rect')
                            .attr('id', 'R')
                            .attr('x', 10 + 160 + intervalWidth)
                            .attr('y', 10 + 80 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 50 + 160 + intervalWidth)
                            .attr('y', 55 + 80 + intervalHeight)
                            .attr('xlink:href', '#R') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(function () {
                                let result =
                                    vf.find(c => c.color === 'R') === undefined
                                        ? 0
                                        : vf.find(c => c.color === 'R').quantity;

                                return getUnitKR(result);
                            });

                        svg.append('rect')
                            .attr('id', 'P')
                            .attr('x', 10 + 240 + intervalWidth)
                            .attr('y', 10 + 80 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '160')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 50 + 240 + intervalWidth)
                            .attr('y', 100 + 80 + intervalHeight)
                            .attr('xlink:href', '#P') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(function () {
                                let result =
                                    vf.find(c => c.color === 'P') === undefined
                                        ? 0
                                        : vf.find(c => c.color === 'P').quantity;

                                return getUnitKR(result);
                            });

                        svg.append('rect')
                            .attr('id', '')
                            .attr('x', 10 + 320 + intervalWidth)
                            .attr('y', 10 + 80 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 35 + 320 + intervalWidth)
                            .attr('y', 40 + 80 + intervalHeight)
                            .attr('xlink:href', '#') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text('');

                        svg.append('rect')
                            .attr('id', '')
                            .attr('x', 10 + intervalWidth)
                            .attr('y', 10 + 160 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 35 + intervalWidth)
                            .attr('y', 40 + 160 + intervalHeight)
                            .attr('xlink:href', '#') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text('');

                        svg.append('rect')
                            .attr('id', 'Z')
                            .attr('x', 10 + 160 + intervalWidth)
                            .attr('y', 10 + 160 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '160')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 50 + 160 + intervalWidth)
                            .attr('y', 100 + 160 + intervalHeight)
                            .attr('xlink:href', '#Z') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(function () {
                                let result =
                                    vf.find(c => c.color === 'Z') === undefined
                                        ? 0
                                        : vf.find(c => c.color === 'Z').quantity;

                                return getUnitKR(result);
                            });

                        svg.append('rect')
                            .attr('id', '')
                            .attr('x', 10 + 320 + intervalWidth)
                            .attr('y', 10 + 160 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 35 + 320 + intervalWidth)
                            .attr('y', 40 + 160 + intervalHeight)
                            .attr('xlink:href', '#') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text('');

                        svg.append('rect')
                            .attr('id', '')
                            .attr('x', 10 + intervalWidth)
                            .attr('y', 10 + 240 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 35 + intervalWidth)
                            .attr('y', 40 + 240 + intervalHeight)
                            .attr('xlink:href', '#') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text('');

                        svg.append('rect')
                            .attr('id', 'U')
                            .attr('x', 10 + 80 + intervalWidth)
                            .attr('y', 10 + 240 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '160')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 50 + 80 + intervalWidth)
                            .attr('y', 100 + 240 + intervalHeight)
                            .attr('xlink:href', '#U') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(function () {
                                let result =
                                    vf.find(c => c.color === 'U') === undefined
                                        ? 0
                                        : vf.find(c => c.color === 'U').quantity;

                                return getUnitKR(result);
                            });

                        svg.append('rect')
                            .attr('id', 'Q')
                            .attr('x', 10 + 240 + intervalWidth)
                            .attr('y', 10 + 240 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '160')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 50 + 240 + intervalWidth)
                            .attr('y', 100 + 240 + intervalHeight)
                            .attr('xlink:href', '#Q') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(function () {
                                let result =
                                    vf.find(c => c.color === 'Q') === undefined
                                        ? 0
                                        : vf.find(c => c.color === 'Q').quantity;

                                return getUnitKR(result);
                            });

                        svg.append('rect')
                            .attr('id', '')
                            .attr('x', 10 + 320 + intervalWidth)
                            .attr('y', 10 + 240 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 35 + 320 + intervalWidth)
                            .attr('y', 40 + 240 + intervalHeight)
                            .attr('xlink:href', '#') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text('');

                        svg.append('rect')
                            .attr('id', '')
                            .attr('x', 10 + intervalWidth)
                            .attr('y', 10 + 320 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 35 + intervalWidth)
                            .attr('y', 40 + 320 + intervalHeight)
                            .attr('xlink:href', '#') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text('');

                        svg.append('rect')
                            .attr('id', 'S')
                            .attr('x', 10 + 160 + intervalWidth)
                            .attr('y', 10 + 320 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 50 + 160 + intervalWidth)
                            .attr('y', 55 + 320 + intervalHeight)
                            .attr('xlink:href', '#S') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(function () {
                                let result =
                                    vf.find(c => c.color === 'S') === undefined
                                        ? 0
                                        : vf.find(c => c.color === 'S').quantity;

                                return getUnitKR(result);
                            });

                        svg.append('rect')
                            .attr('id', '')
                            .attr('x', 10 + 320 + intervalWidth)
                            .attr('y', 10 + 320 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 35 + 320 + intervalWidth)
                            .attr('y', 40 + 320 + intervalHeight)
                            .attr('xlink:href', '#') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text('');

                        svg.append('rect')
                            .attr('id', '6')
                            .attr('x', 10 + intervalWidth)
                            .attr('y', 10 + 400 + intervalHeight)
                            .attr('width', '160')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 90 + intervalWidth)
                            .attr('y', 55 + 400 + intervalHeight)
                            .attr('xlink:href', '#6') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(function () {
                                let result =
                                    vf.find(c => c.color === '6') === undefined
                                        ? 0
                                        : vf.find(c => c.color === '6').quantity;

                                return getUnitKR(result);
                            });

                        svg.append('rect')
                            .attr('id', '4')
                            .attr('x', 10 + 160 + intervalWidth)
                            .attr('y', 10 + 400 + intervalHeight)
                            .attr('width', '80')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 50 + 160 + intervalWidth)
                            .attr('y', 55 + 400 + intervalHeight)
                            .attr('xlink:href', '#4') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(function () {
                                let result =
                                    vf.find(c => c.color === '4') === undefined
                                        ? 0
                                        : vf.find(c => c.color === '4').quantity;

                                return getUnitKR(result);
                            });

                        svg.append('rect')
                            .attr('id', '2')
                            .attr('x', 10 + 240 + intervalWidth)
                            .attr('y', 10 + 400 + intervalHeight)
                            .attr('width', '160')
                            .attr('height', '80')
                            .attr('fill', 'none') //내부색
                            .attr('stroke', 'black') //테두리색
                            .attr('stroke-width', '1') //테두리 두께
                            .attr('opacity', '1'); //불투명도

                        svg.append('text')
                            .style('text-anchor', 'middle')
                            .attr('x', 90 + 240 + intervalWidth)
                            .attr('y', 55 + 400 + intervalHeight)
                            .attr('xlink:href', '#2') //place the ID of the path here
                            .attr('startOffset', '50%') //place the text halfway on the arc
                            .text(function () {
                                let result =
                                    vf.find(c => c.color === '2') === undefined
                                        ? 0
                                        : vf.find(c => c.color === '2').quantity;

                                return getUnitKR(result);
                            });

                            lastHeight = intervalHeight;
                    }

                    w++;
                });
                h++;
            });
            kittingCount++;
        });
    }, [props.data]);

    return <div className={styles.kittingFrame} ref={svgRef}></div>;
};
export default AllocationKittingRule;
