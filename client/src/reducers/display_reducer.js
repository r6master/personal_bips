import {
    FETCH_COORDINATES_FAIL,
    FETCH_COORDINATES_REQUEST,
    FETCH_COORDINATES_SUCCESS,
    FETCH_PRODUCT_LIST_FAIL,
    FETCH_PRODUCT_LIST_REQUEST,
    FETCH_PRODUCT_LIST_SUCCESS,
    RESET_COORDINATES,
    RESET_PRODUCT_LIST,
} from '../actions/types';

const INITIAL_STATE = {
    product_list: [],
    coordinates: [],
    is_product_list_fetching: null,
    is_coordinates_fetching: null,
};

const displayReducer = (state = INITIAL_STATE, { type, payload }) => {
    switch (type) {
        case FETCH_PRODUCT_LIST_REQUEST:
            return {
                ...state,
                is_product_list_fetching: payload,
            };
        case FETCH_PRODUCT_LIST_SUCCESS:
            return {
                ...state,
                product_list: payload,
            };
        case FETCH_PRODUCT_LIST_FAIL:
            return {
                ...state,
                is_product_list_fetching: payload,
                error_msg: payload,
            };
        case RESET_PRODUCT_LIST:
            return {
                ...state,
                product_list: [],
            };
        case FETCH_COORDINATES_REQUEST:
            return {
                ...state,
                is_coordinates_fetching: payload,
            };
        case FETCH_COORDINATES_SUCCESS:
            return {
                ...state,
                coordinates: payload,
            };
        case FETCH_COORDINATES_FAIL:
            return {
                ...state,
                is_coordinates_fetching: payload,
                error_msg: payload,
            };
        case RESET_COORDINATES:
            return {
                ...state,
                coordinates: [],
            };
        default:
            return state;
    }
};

export default displayReducer;
