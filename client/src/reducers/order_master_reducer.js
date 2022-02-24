// import {
//     FETCH_ORDER_MASTER_REQUEST,
//     FETCH_ORDER_MASTER_SUCCESS,
//     FETCH_ORDER_MASTER_FAIL,
//     RESET_ORDER_MASTER,
// } from '../actions/types';

const INITIAL_STATE = {
    order_master: [],
    is_order_master_fetching: null,
    error_msg: null,
};

const placementReducer = (state = INITIAL_STATE, { type, payload }) => {
    switch (type) {
        case FETCH_ORDER_MASTER_REQUEST:
            return {
                ...state,
                is_order_master_fetching: payload,
            };
        case FETCH_ORDER_MASTER_SUCCESS:
            return {
                ...state,
                order_master: payload,
                is_order_master_fetching: false,
                error_msg: null,
            };
        case FETCH_ORDER_MASTER_FAIL:
            return {
                ...state,
                is_order_master_fetching: payload,
                error_msg: payload,
            };
        case RESET_ORDER_MASTER:
            return {
                ...state,
                order_master: [],
            };
        default:
            return state;
    }
};

// export default placementReducer;
