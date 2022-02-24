import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './PlacementByProduct.module.css';
import PlacementByProductBom from './PlacementByProductBom';
import PlacementByProductResult from './PlacementByProductResult';
import LEDPlacementByProduct from './LEDPlacementByProduct';
import {
    fetchPlacementBom,
    resetPlacementResultData,
    resetLEDPlacements,
    resetSelectedItem,
    resetResult,
    resetResultCoord,
    resetPlacementBom
} from '../../actions';
import PlacementByProductResultView from './PlacementByProductResultView';

const PlacementByProduct = () => {
    const dispatch = useDispatch();
    const placement = useSelector(state => state.placement);

    useEffect(() => {
        dispatch(fetchPlacementBom());
        return () => {
            dispatch(resetPlacementBom());
            dispatch(resetPlacementResultData());
            dispatch(resetLEDPlacements());
            dispatch(resetSelectedItem());
            dispatch(resetResult());
            dispatch(resetResultCoord());
        };
    }, [dispatch]);

    return (
        <div className={styles.MainLayout}>
            <div className={styles.InfoLayout}>
                <PlacementByProductBom />
                <PlacementByProductResult />
                {placement.placement_result_coord !== null && placement.placement_result_coord.length > 0 && <PlacementByProductResultView data={placement.placement_result_coord} />}
            </div>
            {placement.led_placements.map(item => {
                return <LEDPlacementByProduct />;
            })}
        </div>
    );
};

export default PlacementByProduct;
