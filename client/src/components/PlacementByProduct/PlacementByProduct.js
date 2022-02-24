import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './PlacementByProduct.module.css';
import PlacementByProductBom from './PlacementByProductBom';
import BinQuantityHistory from './BinQuantityHistory';
import LEDPlacementByProduct from './LEDPlacementByProduct';
// import {
//     fetchPlacementBom,
//     resetPlacementResultData,
//     resetLEDPlacements,
//     resetSelectedItem,
//     resetResult,
//     resetResultCoord,
//     resetPlacementBom,
//     resetProductList,
//     resetSelectedProduct,
// } from '../../actions';
import PlacementByProductResultView from './ResultHistory';
import ProductListTable from '../Common/ProductListTable';
import { Tabs } from 'antd';
import PlacementHistory from './PlacementHistory';

const { TabPane } = Tabs;

const PlacementByProduct = () => {
    const dispatch = useDispatch();
    const placement = useSelector(state => state.placement);

    // useEffect(() => {
    //     // dispatch(fetchPlacementBom());
    //     return () => {
    //         // dispatch(resetProductList());
    //         // dispatch(resetPlacementResultData());
    //         // dispatch(resetLEDPlacements());
    //         // dispatch(resetSelectedItem());
    //         // dispatch(resetResult());
    //         // dispatch(resetResultCoord());
    //     };
    // }, [dispatch]);

    // useEffect(() => {
    //     return () => {
    //         dispatch(resetSelectedProduct());
    //     };
    // }, [dispatch]);

    return (
        <div className={styles.MainLayout}>
            <div className={styles.InfoLayout}>
                {/* <PlacementByProductBom />
                <PlacementByProductResult />
                {placement.placement_result_coord !== null &&
                    placement.placement_result_coord.length > 0 && (
                        <PlacementByProductResultView data={placement.placement_result_coord} />
                    )} */}
                <ProductListTable />
            </div>
            <Tabs>
                <TabPane tab="History" key="1">
                    <PlacementHistory data={placement.placement_result_coord} />
                </TabPane>
                <TabPane tab="Placement" key="2">
                    <LEDPlacementByProduct />
                </TabPane>
            </Tabs>
            {/* {placement.led_placements.map(item => {
                return <LEDPlacementByProduct />;
            })} */}
        </div>
    );
};

export default PlacementByProduct;
