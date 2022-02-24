import {
    FETCH_ALLOCATION_ORDER_MASTER_REQUEST,
    FETCH_ALLOCATION_ORDER_MASTER_SUCCESS,
    FETCH_ALLOCATION_ORDER_MASTER_FAIL,
    RESET_ALLOCATION_ORDER_MASTER,
    FETCH_ALLOCATION_BOM_REQUEST,
    FETCH_ALLOCATION_BOM_SUCCESS,
    FETCH_ALLOCATION_BOM_FAIL,
    RESET_ALLOCATION_BOM,
    FETCH_ALLOCATION_BIN_REQUEST,
    FETCH_ALLOCATION_BIN_SUCCESS,
    FETCH_ALLOCATION_BIN_FAIL,
    RESET_ALLOCATION_BIN,
    FETCH_ALLOCATION_STOCK_REQUEST,
    FETCH_ALLOCATION_STOCK_SUCCESS,
    FETCH_ALLOCATION_STOCK_FAIL,
    RESET_ALLOCATION_STOCK,
    CHANGE_ALLOCATION_STOCK,
} from '../actions/types';

const INITIAL_STATE = {
    order_master: [],
    bom: [],
    bin: [],
    stock: [],
    is_order_master_fetching: null,
    is_bom_fetching: null,
    is_bin_fetching: null,
    is_stock_fetching: null,
    error_msg: null,
};

const allocationReducer = (state = INITIAL_STATE, { type, payload }) => {
    switch (type) {
        case FETCH_ALLOCATION_ORDER_MASTER_REQUEST:
            return {
                ...state,
                is_order_master_fetching: payload,
            };
        case FETCH_ALLOCATION_ORDER_MASTER_SUCCESS:
            return {
                ...state,
                order_master: payload,
                is_order_master_fetching: false,
                error_msg: null,
            };
        case FETCH_ALLOCATION_ORDER_MASTER_FAIL:
            return {
                ...state,
                is_order_master_fetching: payload,
                error_msg: payload,
            };
        case RESET_ALLOCATION_ORDER_MASTER:
            return {
                ...state,
                order_master: [],
            };
        case FETCH_ALLOCATION_BOM_REQUEST:
            return {
                ...state,
                is_bom_fetching: payload,
            };
        case FETCH_ALLOCATION_BOM_SUCCESS:
            return {
                ...state,
                bom: payload,
                is_bom_fetching: false,
                error_msg: null,
            };
        case FETCH_ALLOCATION_BOM_FAIL:
            return {
                ...state,
                is_bom_fetching: payload,
                error_msg: payload,
            };
        case RESET_ALLOCATION_BOM:
            return {
                ...state,
                bom: [],
            };
        case FETCH_ALLOCATION_BIN_REQUEST:
            return {
                ...state,
                is_bin_fetching: payload,
            };
        case FETCH_ALLOCATION_BIN_SUCCESS:
            return {
                ...state,
                bin: payload,
                is_bin_fetching: false,
                error_msg: null,
            };
        case FETCH_ALLOCATION_BIN_FAIL:
            return {
                ...state,
                is_bin_fetching: payload,
                error_msg: payload,
            };
        case RESET_ALLOCATION_BIN:
            return {
                ...state,
                bin: [],
            };
        case FETCH_ALLOCATION_STOCK_REQUEST:
            return {
                ...state,
                is_stock_fetching: payload,
            };
        case FETCH_ALLOCATION_STOCK_SUCCESS:
            return {
                ...state,
                stock: payload,
                is_stock_fetching: false,
                error_msg: null,
            };
        case FETCH_ALLOCATION_STOCK_FAIL:
            return {
                ...state,
                is_stock_fetching: payload,
                error_msg: payload,
            };
        case RESET_ALLOCATION_STOCK:
            return {
                ...state,
                stock: [],
            };
        case CHANGE_ALLOCATION_STOCK:
            return {
                ...state,
                stock: state.stock.map(element =>
                    element.part_code === payload.part_code &&
                    element.bin_code === payload.bin_code &&
                    element.warehouse_code === payload.warehouse_code
                        ? payload
                        : element,
                ),
            };
        default:
            return state;
    }
};

export default allocationReducer;
