import React from 'react';
import BinQuantityHistory from './BinQuantityHistory';
import ResultHistory from './ResultHistory';

function PlacementHistory(props) {
    return (
        <section>
            <BinQuantityHistory />
            {/* <ResultHistory data={props.data} /> */}
        </section>
    );
}

export default PlacementHistory;
