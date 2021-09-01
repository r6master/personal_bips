import { combineReducers } from 'redux';
import currentUserReducer from './current_user_reducer';
import selectedModuleReducer from './selected_module_reducer';
import userReducer from './user_reducer';
import testReducer from './test_reducer';

// combine all the reducers into on rootReducer

// rootReducer structure:
// {
//   abnormal_report: {...},
//   guide: {...},
//   .....
// }

const rootReducer = combineReducers({
    current_user: currentUserReducer,
    selected_module: selectedModuleReducer,
    user: userReducer,
    test: testReducer,
});

export default rootReducer;
