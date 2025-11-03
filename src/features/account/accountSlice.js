import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { type } from "@testing-library/user-event/dist/type";
import { useSelector } from "react-redux";

const initialState = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
  isLoading: false,
  error: null,
};

export const deposit = createAsyncThunk(
  "account/deposit",
  async ({ depositAmount, currency }) => {
    if (currency === "USD") return depositAmount;

    const res = await fetch(
      `https://api.frankfurter.dev/v1/latest?base=${currency}&symbols=USD`
    );
    const data = await res.json();
    return depositAmount * data.rates.USD;
  }
);

const accountSlice = createSlice({
  name: "account",
  initialState: initialState,
  reducers: {
    // deposit(state, action) {
    //   state.balance += action.payload;
    // },

    withdraw(state, action) {
      state.balance -= action.payload;
    },
    requestLoan: {
      prepare(loanAmount, loanPurpose) {
        return {
          payload: { loanAmount, loanPurpose },
        };
      },
      reducer(state, action) {
        if (state.loan > 0) return;
        state.loan = action.payload.loanAmount;
        state.loanPurpose = action.payload.loanPurpose;
        state.balance += action.payload.loanAmount;
      },
    },
    payLoan(state, action) {
      state.balance -= state.loan;
      state.loan = 0;
      state.loanPurpose = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(deposit.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deposit.fulfilled, (state, action) => {
        state.balance += action.payload;
        state.isLoading = false;
      })
      .addCase(deposit.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });
  },
});

export default accountSlice.reducer;
export const { withdraw, payLoan, requestLoan } = accountSlice.actions;

// function accountReducer(state = initialState, action) {
//   switch (action.type) {
//     case "account/deposit":
//       return {
//         ...state,
//         balance: state.balance + action.payload,
//         isLoading: false,
//       };
//     case "account/withdraw":
//       return { ...state, balance: state.balance - action.payload };

//     case "account/requestLoan":
//       if (state.loan > 0) return state;
//       return {
//         ...state,
//         loan: action.payload.loanAmount,
//         loanPurpose: action.payload.loanPurpose,
//         balance: state.balance + action.payload.loanAmount,
//       };
//     case "account/convertingCurrency":
//       return { ...state, isLoading: true };
//     case "account/payLoan":
//       if (state.balance - state.loan <= 0) return state;
//       return {
//         ...state,
//         balance: state.balance - state.loan,
//         loan: 0,
//         loanPurpose: "",
//       };
//     default:
//       return state;
//   }
// }

// export default accountReducer;
// export function deposit(depositAmount, currency) {
//   if (currency === "USD")
//     return { type: "account/deposit", payload: depositAmount };

//   return async function (dispatch, getState) {
//     dispatch({ type: "account/convertingCurrency" });
//     const res = await fetch(
//       `https://api.frankfurter.dev/v1/latest?base=${currency}&symbols=USD`
//     );
//     const resJson = await res.json();

//     dispatch({ type: "account/deposit", payload: resJson.rates.USD });
//   };
// }

// export function withdraw(withdrawAmount) {
//   return { type: "account/withdraw", payload: withdrawAmount };
// }

// export function requestLoan(loanAmount, loanPurpose) {
//   return { type: "account/requestLoan", payload: { loanAmount, loanPurpose } };
// }

// export function payLoan() {
//   return { type: "account/payLoan" };
// }
