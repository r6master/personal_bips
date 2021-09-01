// Redux action creators

import axios from 'axios';
import * as types from './types';

export const fetchCurrentUserData = () => async dispatch => {
    dispatch({
        type: types.FETCH_CURRENT_USER_REQUEST,
        payload: true,
    });
    try {
        const request = await axios.get('/api/current_user');
        const { data } = request;
        dispatch({
            type: types.FETCH_CURRENT_USER_SUCCESS,
            payload: data,
        });
    } catch (err) {
        dispatch({
            type: types.FETCH_CURRENT_USER_FAIL,
            payload: err,
        });
    }
};

export const changeUserProfileUrl = url => ({
    type: types.CHANGE_USER_PROFILE_URL,
    payload: url,
});

export const deleteUserProfileUrl = () => ({
    type: types.DELETE_USER_PROFILE_URL,
});

export const selectModule = (name, id) => ({
    type: types.SELECT_MODULE,
    payload: {
        name,
        id,
    },
});

export const fetchUserData = id => async dispatch => {
    dispatch({
        type: types.FETCH_USER_DATA_REQUEST,
        payload: true,
    });
    try {
        const request = await axios.get(`/api/user?id=${id}`);
        dispatch({
            type: types.FETCH_USER_DATA_SUCCESS,
            payload: request.data,
        });
    } catch (err) {
        dispatch({
            type: types.FETCH_USER_DATA_FAIL,
            payload: err,
        });
    }
};

export const fetchTestData = () => async dispatch => {
    dispatch({
        type: types.FETCH_TEST_DATA_REQUEST,
        payload: true,
    });
    try {
        const request = await axios.get('/api/test');
        const { data } = request;
        dispatch({
            type: types.FETCH_TEST_DATA_SUCCESS,
            payload: data,
        });
    } catch (err) {
        dispatch({
            type: types.FETCH_TEST_DATA_FAIL,
            payload: err,
        });
    }
};
