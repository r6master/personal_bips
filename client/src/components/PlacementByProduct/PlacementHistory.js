import React from 'react';
import BinQuantityHistory from './BinQuantityHistory';
import ResultHistory from './ResultHistory';

function PlacementHistory(props) {
    return (
        <section>
            <BinQuantityHistory />
            {props.data.length != 0 ? <ResultHistory data={props.data} /> : null}
        </section>
    );
}

export default PlacementHistory;
