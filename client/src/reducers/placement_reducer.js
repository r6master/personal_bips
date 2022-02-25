import {
    FETCH_PLACEMENT_RESULT_REQUEST,
    FETCH_PLACEMENT_RESULT_SUCCESS,
    FETCH_PLACEMENT_RESULT_FAIL,
    RESET_PLACEMENT_RESULT,
    SET_LED_PLACEMENTS,
    RESET_LED_PLACEMENTS,
    SET_SELECTED_ITEM,
    RESET_SELECTED_ITEM,
    SET_RESULT,
    RESET_RESULT,
    SET_RESULT_COORD,
    RESET_RESULT_COORD,
    FETCH_PLACEMENT_BOM_REQUEST,
    FETCH_PLACEMENT_BOM_SUCCESS,
    FETCH_PLACEMENT_BOM_FAIL,
    RESET_PLACEMENT_BOM,
    RESET_BIN_LIST,
    SET_BIN_LIST,
} from '../actions/types';

const INITIAL_STATE = {
    selected_item: null,
    // selected_item: {},
    placement_result: [],
    placement_result_coord: [],
    led_placements: [],
    result: [],
    bin_list: '',
    is_placement_result_fetching: null,
    error_msg: null,
};

const placementReducer = (state = INITIAL_STATE, { type, payload }) => {
    switch (type) {
        case FETCH_PLACEMENT_RESULT_REQUEST:
            return {
                ...state,
                is_placement_result_fetching: payload,
            };
        case FETCH_PLACEMENT_RESULT_SUCCESS:
            return {
                ...state,
                placement_result: payload,
                is_placement_result_fetching: false,
                error_msg: null,
            };
        case FETCH_PLACEMENT_RESULT_FAIL:
            return {
                ...state,
                is_placement_result_fetching: payload,
                error_msg: payload,
            };
        case RESET_PLACEMENT_RESULT:
            return {
                ...state,
                placement_result: [],
            };

        case SET_LED_PLACEMENTS:
            return {
                ...state,
                led_placements: payload,
            };

        case RESET_LED_PLACEMENTS:
            return {
                ...state,
                led_placements: [],
            };
        case SET_SELECTED_ITEM:
            return {
                ...state,
                selected_item: payload,
            };

        case RESET_SELECTED_ITEM:
            return {
                ...state,
                selected_item: {},
            };
        case SET_RESULT:
            return {
                ...state,
                result: payload,
            };

        case RESET_RESULT:
            return {
                ...state,
                result: {},
            };
        case SET_BIN_LIST:
            return {
                ...state,
                bin_list: payload,
            };

        case RESET_BIN_LIST:
            return {
                ...state,
                bin_list: '',
            };

        case SET_RESULT_COORD:
            return {
                ...state,
                placement_result_coord: payload,
            };

        case RESET_RESULT_COORD:
            return {
                ...state,
                placement_result_coord: [],
            };
        case FETCH_PLACEMENT_BOM_REQUEST:
            return {
                ...state,
                is_bom_fetching: payload,
            };
        case FETCH_PLACEMENT_BOM_SUCCESS:
            return {
                ...state,
                bom: payload,
                is_bom_fetching: false,
                error_msg: null,
            };
        case FETCH_PLACEMENT_BOM_FAIL:
            return {
                ...state,
                is_bom_fetching: payload,
                error_msg: payload,
            };
        case RESET_PLACEMENT_BOM:
            return {
                ...state,
                bom: [],
            };
        default:
            return state;
    }
};

export default placementReducer;
