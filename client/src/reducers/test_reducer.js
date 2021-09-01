import {
    FETCH_TEST_DATA_REQUEST,
    FETCH_TEST_DATA_SUCCESS,
    FETCH_TEST_DATA_FAIL,
} from '../actions/types';

const INITIAL_STATE = {
    data: [],
    is_fetching: null,
    error_msg: null,
};

const testReducer = (state = INITIAL_STATE, { type, payload }) => {
    switch (type) {
        case FETCH_TEST_DATA_REQUEST:
            return {
                ...state,
                is_fetching: payload,
            };
        case FETCH_TEST_DATA_SUCCESS:
            return {
                ...state,
                data: payload,
                is_fetching: false,
                error_msg: null,
            };
        case FETCH_TEST_DATA_FAIL:
            return {
                ...state,
                data: [],
                is_fetching: false,
                error_msg: payload,
            };
        default:
            return state;
    }
};

export default testReducer;
