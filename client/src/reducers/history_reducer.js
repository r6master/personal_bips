import {
    RESET_HISTORY_PLACEMENTS,
    RESET_HISTORY_RESULT,
    RESET_SELECTED_BIN_HISTORY,
    SET_HISTORY_PLACEMENTS,
    SET_HISTORY_RESULT,
    SET_SELECTED_BIN_HISTORY,
} from '../actions/types';

const INITIAL_STATE = {
    history_placements: [],
    history_result: [],
    selected_bin_history: {},
};

const historyReducer = (state = INITIAL_STATE, { type, payload }) => {
    switch (type) {
        case SET_HISTORY_PLACEMENTS:
            return {
                ...state,
                history_placements: payload,
            };

        case RESET_HISTORY_PLACEMENTS:
            return {
                ...state,
                history_placements: [],
            };
        case SET_HISTORY_RESULT:
            return {
                ...state,
                history_result: payload,
            };

        case RESET_HISTORY_RESULT:
            return {
                ...state,
                history_result: [],
            };

        case SET_SELECTED_BIN_HISTORY:
            return {
                ...state,
                selected_bin_history: payload,
            };

        case RESET_SELECTED_BIN_HISTORY:
            return {
                ...state,
                selected_bin_history: [],
            };
        default:
            return state;
    }
};

export default historyReducer;
