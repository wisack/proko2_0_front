import { createStore, combineReducers, applyMiddleware } from 'redux'
import { composeWithDevTools } from 'redux-devtools-extension';
import thunk from 'redux-thunk'
import groupReducer from './reducers/groupReducer';
import messageReducer from './reducers/messageReducer';
import otherGroupsReducer from './reducers/otherGroupsReducer';
import superGroupsReducer from './reducers/superGroupsReducer'
import archiveReducer from "./reducers/archiveReducer.js"
const reducer = combineReducers({
    supergroups: superGroupsReducer,
    group: groupReducer,
    othergroups: otherGroupsReducer,
    messages: messageReducer,
    archives: archiveReducer,
})
const rootReducer = (state, action) => {
    if (action.type === 'LOGGED_OUT') {
        state = undefined;
    }

    return reducer(state, action);
};

const store = createStore(
    rootReducer, composeWithDevTools(applyMiddleware(thunk))
)
export default store
