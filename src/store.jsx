import { fetchReducer } from "./users/Userreducer";
import {createStore,applyMiddleware }from 'redux'
import {composeWithDevTools} from '@redux-devtools/extension'

import { thunk } from "redux-thunk";

export const userStore=createStore(fetchReducer,composeWithDevTools(applyMiddleware(thunk)))