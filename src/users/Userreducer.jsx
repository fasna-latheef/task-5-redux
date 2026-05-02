import { fetchUserFailed,fetchUserRequest,fetchUserSuccess } from "./Useractions";
import { FETCH_USER_FAILED,FETCH_USER_REQUEST,FETCH_USER_SUCCESS,userInitialState } from "./Useractions";

export function fetchReducer(state=userInitialState,action){
    switch(action.type){
        case FETCH_USER_REQUEST:
            return{ ...state,
                loading:true,
               
            }
            case FETCH_USER_SUCCESS:
            return{
                loading:false,
                data:action.payload,
                errors:""
            }
            case FETCH_USER_FAILED:
            return{
                loading:false,
               data:[],
                errors:action.payload
                
            }
            default:
                return state
    }


}