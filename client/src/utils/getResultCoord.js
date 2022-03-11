import React from 'react';

export const getResultCoord = placement => {
    const children = [];

    if (Object.keys(placement.result).length !== 0) {
        placement.result.forEach(element => {
            let obj = {};
            let slotStr = '';
            obj['quantity'] = element.coords.length;

            element.coords.forEach(item => {
                slotStr += item.slot_name + ',';
            });
            obj['slotStr'] = slotStr.slice(0, -1);

            children.push(
                <div key={`${element.bin}_${element.id}`}>
                    <br />
                    {'[' + obj['quantity'] + ']   ' + obj['slotStr'] + '\n'}
                </div>,
            );
        });
    } else {
        const keyGenerator = element => {
            const keyA = element.slot.split(':')[0];
            const key = `${keyA}_${element.quantity}`;
            return key;
        };

        placement.placement_result_coord.forEach(element => {
            let obj = {};

            obj['quantity'] = element.quntity;
            obj['slot'] = element.slot;

            children.push(
                <div key={keyGenerator(element)}>
                    <br />
                    {/* {'[' + obj['quantity'] + ']   ' + obj['slotStr'] + '\n'} */}
                    {`[${obj['quantity']}]  ${obj['slot']}`}
                </div>,
            );
        });
    }
    return children;
};
export const getHistoryResultCoord = placement => {
    const children = [];

    if (Object.keys(placement.history_result).length !== 0) {
        placement.history_result.forEach(element => {
            let obj = {};
            let slotStr = '';
            obj['quantity'] = element.coords.length;

            element.coords.forEach(item => {
                slotStr += item.slot_name + ',';
            });
            obj['slotStr'] = slotStr.slice(0, -1);

            children.push(
                <div key={`${element.bin}_${element.id}`}>
                    <br />
                    {'[' + obj['quantity'] + ']   ' + obj['slotStr'] + '\n'}
                </div>,
            );
        });
    } else {
        const keyGenerator = element => {
            const keyA = element.slot.split(':')[0];
            const key = `${keyA}_${element.quantity}`;
            return key;
        };

        placement.placement_result_coord.forEach(element => {
            let obj = {};

            obj['quantity'] = element.quntity;
            obj['slot'] = element.slot;

            children.push(
                <div key={keyGenerator(element)}>
                    <br />
                    {/* {'[' + obj['quantity'] + ']   ' + obj['slotStr'] + '\n'} */}
                    {`[${obj['quantity']}]  ${obj['slot']}`}
                </div>,
            );
        });
    }
    return children;
};
