import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './Placement.module.css';
import PlacementOrderMaster from './PlacementOrderMaster';
import PlacementAllocationResult from './PlacementAllocationResult';
import PlacementResult from './PlacementResult';
import LEDPlacement from './LEDPlacement';
import {
    fetchPlacementOrderMasterData,
    resetPlacementOrderMasterData,
    resetPlacementAllocationResultData,
    resetPlacementResultData,
    resetLEDPlacements,
    resetSelectedItem,
    resetResult,
    resetResultCoord
} from '../../actions';
import PlacementResultView from './PlacementResultView';

const Placement = () => {
    const dispatch = useDispatch();
    const placement = useSelector(state => state.placement);

    useEffect(() => {
        dispatch(fetchPlacementOrderMasterData());
        return () => {
            dispatch(resetPlacementOrderMasterData());
            dispatch(resetPlacementAllocationResultData());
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
                <PlacementOrderMaster />
                <PlacementAllocationResult />
                <PlacementResult />
                {placement.placement_result_coord !== null && placement.placement_result_coord.length > 0 && <PlacementResultView data={placement.placement_result_coord} />}
            </div>
            {placement.led_placements.map(item => {
                return <LEDPlacement />;
            })}
        </div>
    );
};

export default Placement;
