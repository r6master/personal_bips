import React from 'react';

import styles from './CoordDisplay.module.css';
import CoordinatesTable from './CoordinatesTable';
import ProductListTable from '../Common/ProductListTable';

function CoordDisplay(props) {
    return (
        <div className={styles.Mainlayout}>
            <div>
                <span className={styles.mainTitle}>Product list</span>
                <ProductListTable isDeletable={true} />
            </div>
            <div>
                <span className={styles.mainTitle}>Coordinates</span>
                <CoordinatesTable />
            </div>
        </div>
    );
}

export default CoordDisplay;
