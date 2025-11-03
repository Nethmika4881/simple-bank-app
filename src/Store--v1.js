import { type } from "@testing-library/user-event/dist/type";
import { combineReducers, createStore } from "redux";

const CustomerInitialState = {
  fullName: "",
  nationalID: "",
  createdAt: "",
};

function createCustomer(fullName, nationalID) {
  return {
    type: "customer/createCustomer",
    payload: { fullName, nationalID, createdAt: new Date().toISOString() },
  };
}

function updateName(fullName) {
  return { type: "customer/updateName", payload: fullName };
}

function customerReducer(state = CustomerInitialState, action) {
  switch (action.type) {
    case "customer/createCustomer":
      return {
        ...state,
        fullName: action.payload.fullName,
        nationalID: action.payload.nationalID,
        createdAt: action.payload.createdAt,
      };
    case "customer/updateName":
      return { ...state, fullName: action.payload };
    default:
      return state;
  }
}
const AccountInitialState = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
};
function accountReducer(state = AccountInitialState, action) {
  switch (action.type) {
    case "account/deposit":
      return { ...state, balance: state.balance + action.payload };
    case "account/withdraw":
      return { ...state, balance: state.balance - action.payload };

    case "account/requestLoan":
      if (state.loan > 0) return state;
      return {
        ...state,
        loan: action.payload.loanAmount,
        loanPurpose: action.payload.loanPurpose,
        balance: state.balance + action.payload.loanAmount,
      };

    case "account/payLoan":
      return {
        ...state,
        balance: state.balance - state.loan,
        loan: 0,
        loanPurpose: "",
      };
    default:
      return state;
  }
}

function deposit(depositAmount) {
  return { type: "account/deposit", payload: depositAmount };
}

function withdraw(withdrawAmount) {
  return { type: "account/withdraw", payload: withdrawAmount };
}

function requestLoan(loanAmount, loanPurpose) {
  return { type: "account/requestLoan", payload: { loanAmount, loanPurpose } };
}

function payLoan() {
  return { type: "account/payLoan" };
}

const rootReducer = combineReducers({
  account: accountReducer,
  customer: customerReducer,
});
const store = createStore(rootReducer);
console.log(store.getState());
