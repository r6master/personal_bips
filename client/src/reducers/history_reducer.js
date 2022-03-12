import {
    RESET_HISTORY_PLACEMENTS,
    RESET_HISTORY_RESULT,
    SET_HISTORY_PLACEMENTS,
    SET_HISTORY_RESULT,
} from '../actions/types';

const INITIAL_STATE = {
    history_placements: [],
    history_result: [],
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
        default:
            return state;
    }
};

export default historyReducer;
