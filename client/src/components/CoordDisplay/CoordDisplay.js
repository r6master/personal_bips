import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import styles from './CoordDisplay.module.css';
import CoordinatesTable from './CoordinatesTable';
import ProductListTable from '../Common/ProductListTable';

function CoordDisplay(props) {
    return (
        <div className={styles.Mainlayout}>
            <div>
                <h2>Product list</h2>
                <ProductListTable />
            </div>
            <div>
                <h2>Coordinates</h2>
                <CoordinatesTable />
            </div>
        </div>
    );
}

export default CoordDisplay;
