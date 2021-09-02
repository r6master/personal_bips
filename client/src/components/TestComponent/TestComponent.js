import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTestData } from '../../actions';
import TestComponentTable from './TestComponentTable';

const TestComponent = () => {
    const dispatch = useDispatch();
    const test = useSelector(state => state.test);

    useEffect(() => {
        dispatch(fetchTestData());
    }, []);

    return (
        <div>
            <TestComponentTable />
        </div>
    );
};

export default TestComponent;
