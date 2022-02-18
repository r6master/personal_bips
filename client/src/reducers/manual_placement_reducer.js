import undoable from 'redux-undo';
import {
    SET_MANUAL_PLACEMENT,
} from '../actions/types';

const INITIAL_STATE = {
    data: [],
};

const manualplacementReducer = (state = INITIAL_STATE, { type, payload }) => {
    switch (type) {
        case SET_MANUAL_PLACEMENT:
            return {
                ...state,
                data: payload,
            };
        default:
            return state;
    }
};

const undoableManualPlacementReducer = undoable(manualplacementReducer);
export default undoableManualPlacementReducer;
