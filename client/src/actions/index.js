// Redux action creators

import axios from 'axios';
import * as types from './types';

export const fetchCurrentUserData = () => async dispatch => {
    dispatch({
        type: types.FETCH_CURRENT_USER_REQUEST,
        payload: true,
    });
    try {
        const request = await axios.get('/api/current_user');
        const { data } = request;
        dispatch({
            type: types.FETCH_CURRENT_USER_SUCCESS,
            payload: data,
        });
    } catch (err) {
        dispatch({
            type: types.FETCH_CURRENT_USER_FAIL,
            payload: err,
        });
    }
};

export const selectModule = (name, id) => ({
    type: types.SELECT_MODULE,
    payload: {
        name,
        id,
    },
});

// export const fetchOrderMasterData = status_code => async dispatch => {
//     dispatch({
//         type: types.FETCH_ORDER_MASTER_REQUEST,
//         payload: true,
//     });
//     try {
//         const request = await axios.get('/api/order_master?status_code=' + status_code);
//         const { data } = request;

//         dispatch({
//             type: types.FETCH_ORDER_MASTER_SUCCESS,
//             payload: data,
//         });
//     } catch (err) {
//         dispatch({
//             type: types.FETCH_ORDER_MASTER_FAIL,
//             payload: err,
//         });
//     }
// };

// export const resetOrderMasterData = () => ({
//     type: types.RESET_ORDER_MASTER,
// });

// export const fetchAllocationOrderMasterData = () => async dispatch => {
//     dispatch({
//         type: types.FETCH_ALLOCATION_ORDER_MASTER_REQUEST,
//         payload: true,
//     });
//     try {
//         const request = await axios.get('/api/allocation_order_master');
//         const { data } = request;

//         dispatch({
//             type: types.FETCH_ALLOCATION_ORDER_MASTER_SUCCESS,
//             payload: data,
//         });
//     } catch (err) {
//         dispatch({
//             type: types.FETCH_ALLOCATION_ORDER_MASTER_FAIL,
//             payload: err,
//         });
//     }
// };

// export const resetAllocationOrderMasterData = () => ({
//     type: types.RESET_ALLOCATION_ORDER_MASTER,
// });

// export const fetchAllocationBomData = codes => async dispatch => {
//     dispatch({
//         type: types.FETCH_ALLOCATION_BOM_REQUEST,
//         payload: true,
//     });
//     try {
//         const request = await axios.get(`/api/allocation_bom?codes=${codes}`);
//         const { data } = request;

//         dispatch({
//             type: types.FETCH_ALLOCATION_BOM_SUCCESS,
//             payload: data,
//         });
//     } catch (err) {
//         dispatch({
//             type: types.FETCH_ALLOCATION_BOM_FAIL,
//             payload: err,
//         });
//     }
// };

// export const resetAllocationBomData = () => ({
//     type: types.RESET_ALLOCATION_BOM,
// });

// export const fetchAllocationBinData = part_codes => async dispatch => {
//     dispatch({
//         type: types.FETCH_ALLOCATION_BIN_REQUEST,
//         payload: true,
//     });
//     try {
//         const request = await axios.get('/api/allocation_bin?part_codes=' + part_codes);
//         const { data } = request;

//         dispatch({
//             type: types.FETCH_ALLOCATION_BIN_SUCCESS,
//             payload: data,
//         });
//     } catch (err) {
//         dispatch({
//             type: types.FETCH_ALLOCATION_BIN_FAIL,
//             payload: err,
//         });
//     }
// };

// export const resetAllocationBinData = () => ({
//     type: types.RESET_ALLOCATION_BIN,
// });

// export const fetchAllocationStockData = part_codes => async dispatch => {
//     dispatch({
//         type: types.FETCH_ALLOCATION_STOCK_REQUEST,
//         payload: true,
//     });
//     try {
//         const request = await axios.get('/api/allocation_stock?part_codes=' + part_codes + '');
//         const { data } = request;

//         dispatch({
//             type: types.FETCH_ALLOCATION_STOCK_SUCCESS,
//             payload: data,
//         });
//     } catch (err) {
//         dispatch({
//             type: types.FETCH_ALLOCATION_STOCK_FAIL,
//             payload: err,
//         });
//     }
// };

// export const resetAllocationStockData = () => ({
//     type: types.RESET_ALLOCATION_STOCK,
// });

// export const fetchPlacementOrderMasterData = () => async dispatch => {
//     dispatch({
//         type: types.FETCH_PLACEMENT_ORDER_MASTER_REQUEST,
//         payload: true,
//     });
//     try {
//         const request = await axios.get('/api/placement_order_master');
//         const { data } = request;

//         dispatch({
//             type: types.FETCH_PLACEMENT_ORDER_MASTER_SUCCESS,
//             payload: data,
//         });
//     } catch (err) {
//         dispatch({
//             type: types.FETCH_PLACEMENT_ORDER_MASTER_FAIL,
//             payload: err,
//         });
//     }
// };

// export const resetPlacementOrderMasterData = () => ({
//     type: types.RESET_PLACEMENT_ORDER_MASTER,
// });

// export const fetchPlacementAllocationResultData =
//     (order_number, product_code) => async dispatch => {
//         dispatch({
//             type: types.FETCH_PLACEMENT_ALLOCATION_RESULT_REQUEST,
//             payload: true,
//         });
//         try {
//             const request = await axios.get(
//                 '/api/placement_allocation_result?order_number=' +
//                     order_number +
//                     '&product_code=' +
//                     product_code,
//             );
//             const { data } = request;

//             dispatch({
//                 type: types.FETCH_PLACEMENT_ALLOCATION_RESULT_SUCCESS,
//                 payload: data,
//             });
//         } catch (err) {
//             dispatch({
//                 type: types.FETCH_PLACEMENT_ALLOCATION_RESULT_FAIL,
//                 payload: err,
//             });
//         }
//     };

// export const resetPlacementAllocationResultData = () => ({
//     type: types.RESET_PLACEMENT_ALLOCATION_RESULT,
//     payload: [],
// });

export const fetchPlacementResultData = product_code => async dispatch => {
    dispatch({
        type: types.FETCH_PLACEMENT_RESULT_REQUEST,
        payload: true,
    });
    try {
        const request = await axios.get('/api/placement_result?product_code=' + product_code);
        const { data } = request;

        dispatch({
            type: types.FETCH_PLACEMENT_RESULT_SUCCESS,
            payload: data,
        });
    } catch (err) {
        dispatch({
            type: types.FETCH_PLACEMENT_RESULT_FAIL,
            payload: err,
        });
    }
};

export const resetPlacementResultData = () => ({
    type: types.RESET_PLACEMENT_RESULT,
});

export const setLEDPlacements = placements => ({
    type: types.SET_LED_PLACEMENTS,
    payload: placements,
});

export const resetLEDPlacements = () => ({
    type: types.RESET_LED_PLACEMENTS,
});

export const setSelectedItem = element => ({
    type: types.SET_SELECTED_ITEM,
    payload: element,
});

export const resetSelectedItem = () => ({
    type: types.RESET_SELECTED_ITEM,
});

export const changeAllocationStockData = row => dispatch => {
    dispatch({
        type: types.CHANGE_ALLOCATION_STOCK,
        payload: row,
    });
};

export const setResult = elements => ({
    type: types.SET_RESULT,
    payload: elements,
});

export const resetResult = () => ({
    type: types.RESET_RESULT,
});

export const setResultCoord = elements => ({
    type: types.SET_RESULT_COORD,
    payload: elements,
});

export const resetResultCoord = () => ({
    type: types.RESET_RESULT_COORD,
});

export const fetchUserList = () => async dispatch => {
    dispatch({
        type: types.FETCH_USER_LIST_REQUEST,
        payload: true,
    });
    try {
        const request = await axios.get('/api/users');
        const { data } = request;
        dispatch({
            type: types.FETCH_USER_LIST_SUCCESS,
            payload: data,
        });
    } catch (err) {
        dispatch({
            type: types.FETCH_USER_LIST_FAIL,
            payload: err,
        });
    }
};

export const resetUserList = () => ({
    type: types.RESET_USER_LIST,
});

export const updateIsBanned = data => ({
    type: types.UPDATE_IS_APPROVED,
    payload: data,
});

export const setDataUploadLog = data => ({
    type: types.SET_DATA_UPLOAD_LOG,
    payload: data,
});

export const resetDataUploadLog = data => ({
    type: types.RESET_DATA_UPLOAD_LOG,
});

export const fetchPlacementBom = () => async dispatch => {
    dispatch({
        type: types.FETCH_PLACEMENT_BOM_REQUEST,
        payload: true,
    });
    try {
        const request = await axios.get('/api/placement_bom');
        const { data } = request;

        dispatch({
            type: types.FETCH_PLACEMENT_BOM_SUCCESS,
            payload: data,
        });
    } catch (err) {
        dispatch({
            type: types.FETCH_PLACEMENT_BOM_FAIL,
            payload: err,
        });
    }
};

export const resetPlacementBom = () => ({
    type: types.RESET_PLACEMENT_BOM,
});

let nextManualPlacementId = 0;
export const setManualPlacement = element => ({
    type: 'SET_MANUAL_PLACEMENT',
    id: nextManualPlacementId++,
    payload: element,
});

export const fetchProductList = () => async dispatch => {
    dispatch({
        type: types.FETCH_PRODUCT_LIST_REQUEST,
        payload: true,
    });
    try {
        const request = await axios.get(`/api/products`);
        const { data } = request;

        dispatch({
            type: types.FETCH_PRODUCT_LIST_SUCCESS,
            payload: data,
        });
    } catch (err) {
        dispatch({
            type: types.FETCH_PRODUCT_LIST_FAIL,
            payload: err,
        });
    }
};

export const resetProductList = () => ({
    type: types.RESET_PRODUCT_LIST,
});

export const selectProduct = item => dispatch => {
    dispatch({
        type: types.SET_SELECTED_PRODUCT,
        payload: item,
    });
};

export const resetSelectedProduct = () => ({
    type: types.RESET_SELECTED_PRODUCT,
});

export const fetchCoordinates = product_code => async dispatch => {
    dispatch({
        type: types.FETCH_COORDINATES_REQUEST,
        payload: true,
    });
    try {
        const request = await axios.get(`/api/slots?product_code=${product_code}`);
        const { data } = request;

        dispatch({
            type: types.FETCH_COORDINATES_SUCCESS,
            payload: data,
        });
    } catch (err) {
        dispatch({
            type: types.FETCH_COORDINATES_FAIL,
            payload: err,
        });
    }
};

export const resetCoordinates = () => ({
    type: types.RESET_COORDINATES,
});
