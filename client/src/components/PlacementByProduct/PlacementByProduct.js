import React from 'react';
import { useSelector } from 'react-redux';
import styles from './PlacementByProduct.module.css';
import LEDPlacementByProduct from './LEDPlacementByProduct';
import ProductListTable from '../Common/ProductListTable';
import { Tabs } from 'antd';
import PlacementHistory from './PlacementHistory/PlacementHistory';

const { TabPane } = Tabs;

const PlacementByProduct = () => {
    const placement = useSelector(state => state.placement);

    return (
        <div className={styles.MainLayout}>
            <div className={styles.InfoLayout}>
                <ProductListTable />
            </div>
            <Tabs type="card">
                <TabPane tab="History" key="1">
                    <PlacementHistory
                        data={placement.placement_result_coord}
                        selectedBin={placement.bin_list}
                    />
                </TabPane>
                <TabPane tab="Placement" key="2">
                    {placement.led_placements.map((item, index, { length }) => {
                        if (index + 1 !== length) {
                            return <LEDPlacementByProduct key={index} />;
                        } else {
                            return <LEDPlacementByProduct lastPlacement={true} key={index} />;
                        }
                    })}
                </TabPane>
            </Tabs>
        </div>
    );
};

export default PlacementByProduct;
