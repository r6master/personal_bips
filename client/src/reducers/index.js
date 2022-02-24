import { combineReducers } from 'redux';
import currentUserReducer from './current_user_reducer';
import selectedModuleReducer from './selected_module_reducer';
// import allocationReducer from './allocation_reducer';
import placementReducer from './placement_reducer';
// import orderMasterReducer from './order_master_reducer';
import userListReducer from './user_list_reducer';
import dataUploadReducer from './data_upload_reducer';
import manualPlacementReducer from './manual_placement_reducer';
import displayReducer from './display_reducer';
import productReducer from './product_reducer';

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
    // allocation: allocationReducer,
    // order_master: orderMasterReducer,
    // history: historyReducer,
    placement: placementReducer,
    product: productReducer,
    display: displayReducer,
    user_list: userListReducer,
    data_upload: dataUploadReducer,
    manual_placement: manualPlacementReducer,
});

export default rootReducer;
