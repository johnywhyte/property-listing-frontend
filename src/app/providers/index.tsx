"use client";

import { Provider } from "react-redux";
// import { persistor, store } from "@/store";
import { store } from "@/store";
import { ReactNode } from "react";
// import { PersistGate } from "redux-persist/integration/react";
// import Loader from "@/components/shared/Loader";

const StoreProvider = ({ children }: { children: ReactNode }) => {
  return (
    <Provider store={store}>
      {/* <PersistGate persistor={persistor} loading={<Loader />}> */}
      {children}
      {/* </PersistGate> */}
    </Provider>
  );
};
export default StoreProvider;
