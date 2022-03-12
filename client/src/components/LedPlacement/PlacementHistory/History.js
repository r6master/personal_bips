import React from 'react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPlacementResultData, setHistoryPlacements } from '../../../actions';
import BinQuantityHistory from './BinQuantityHistory';
import ResultHistory from './ResultHistory';

function History(props) {
    const dispatch = useDispatch();
    const history = useSelector(state => state.history);
    const product = useSelector(state => state.product);

    useEffect(() => {
        initHistoryPlacement(product.selected_product);

        // if (history.history_placements.length === 0) {
        //     initHistoryPlacement(product.selected_product);
        // }
    }, [history.selected_product]);

    const initHistoryPlacement = productCode => {
        dispatch(fetchPlacementResultData(productCode));
        let result = [];
        let obj = {};
        obj['bin'] = '0';
        obj['bin_coords'] = 'null';
        result.push(obj);
        dispatch(setHistoryPlacements(result));
    };

    return (
        <section>
            <BinQuantityHistory />
            {props.data.length !== 0 && props.selectedBin !== '' ? (
                <ResultHistory data={props.data} />
            ) : null}
        </section>
    );
}

export default History;
