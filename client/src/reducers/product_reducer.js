import {
    FETCH_PRODUCT_LIST_FAIL,
    FETCH_PRODUCT_LIST_REQUEST,
    FETCH_PRODUCT_LIST_SUCCESS,
    RESET_PRODUCT_LIST,
    SET_SELECTED_PRODUCT,
    RESET_SELECTED_PRODUCT,
} from '../actions/types';

const INITIAL_STATE = {
    product_list: [],
    selected_product: '',
    is_product_list_fetching: null,
};

const productReducer = (state = INITIAL_STATE, { type, payload }) => {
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

        case SET_SELECTED_PRODUCT:
            return {
                ...state,
                selected_product: payload,
            };

        case RESET_SELECTED_PRODUCT:
            return {
                ...state,
                selected_product: '',
            };

        default:
            return state;
    }
};

export default productReducer;
