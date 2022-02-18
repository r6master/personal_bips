import {
    FETCH_USER_LIST_REQUEST,
    FETCH_USER_LIST_SUCCESS,
    FETCH_USER_LIST_FAIL,
    RESET_USER_LIST,
    UPDATE_IS_APPROVED
} from '../actions/types';

const INITIAL_STATE = {
    users: [],
    is_fetching_users: null,
    error_msg: null,
};

const userListReducer = (state = INITIAL_STATE, { type, payload }) => {
    switch (type) {
        case FETCH_USER_LIST_REQUEST:
            return {
                ...state,
                is_fetching_users: payload,
            };
        case FETCH_USER_LIST_SUCCESS:
            return {
                ...state,
                users: payload,
                is_fetching_users: false,
                error_msg: null,
            };
        case FETCH_USER_LIST_FAIL:
            return {
                ...state,
                is_fetching_users: payload,
                error_msg: payload,
            };
        case RESET_USER_LIST:
            return {
                ...state,
                users: [],
            };

        case UPDATE_IS_APPROVED:
            return {
                ...state,
                users: state.users.map(user =>
                    user.id === payload.id ? { ...user, is_approved: payload.is_approved, 
                        status: payload.is_approved === null
                        ? 'Pending'
                        : payload.is_approved
                        ? 'Approved'
                        : 'Suspended'} : user,
                ),
            };
        default:
            return state;
    }
};

export default userListReducer;
