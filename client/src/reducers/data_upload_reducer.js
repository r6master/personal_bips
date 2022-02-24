import {
    SET_DATA_UPLOAD_LOG,
    RESET_DATA_UPLOAD_LOG
} from '../actions/types';

const INITIAL_STATE = {
    log: []
};

const dataUploadReducer = (state = INITIAL_STATE, { type, payload }) => {
    switch (type) {
        case SET_DATA_UPLOAD_LOG:
            return {
                ...state,
                log: payload,
            };
        case RESET_DATA_UPLOAD_LOG:
            return {
                ...state,
                log: [],
            };
        default:
            return state;
    }
};

export default dataUploadReducer;
