import { SHOW_POPUP1, HIDE_POPUP1 } from "./Actions";

const initialState = {
  isPopUp1Visible: false,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case SHOW_POPUP1:
      return { ...state, isPopUp1Visible: true };
    case HIDE_POPUP1:
      return { ...state, isPopUp1Visible: false };
    default:
      return state;
  }
};

export default reducer;
