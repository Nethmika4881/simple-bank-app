// import { applyMiddleware, combineReducers, createStore } from "redux";

import { configureStore } from "@reduxjs/toolkit";
import accountReducer from "./features/account/accountSlice";
import customerReducer from "./features/customer/customerSlice";

const store = configureStore({
  reducer: {
    account: accountReducer,
    customer: customerReducer,
  },
});

// const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;
