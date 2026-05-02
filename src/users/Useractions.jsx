export const FETCH_USER_REQUEST='FETCH_USER_REQUEST'
export const FETCH_USER_SUCCESS='FETCH_USER_SUCCESS'
export const FETCH_USER_FAILED='FETCH_USER_FAILED'


export const userInitialState={
    loading:false,
    data:[],
    errors:""
}

export function fetchUserRequest(){
    return{
        type:FETCH_USER_REQUEST
    }

}

export function fetchUserSuccess(usersdata){
    return{
        type:FETCH_USER_SUCCESS,
        payload:usersdata
    }

}

export function fetchUserFailed(err){
    return{
        type:FETCH_USER_FAILED,
        payload:err
    }

}

export function fetchUsers(){
    return async(dispatch)=>{
        dispatch(fetchUserRequest())
       try {
        const res=await fetch("https://jsonplaceholder.typicode.com/users");
        const datas=await res.json();
       
        dispatch(fetchUserSuccess(datas))
}
catch(errorrs){
    console.error(errorrs)
    dispatch(fetchUserFailed(errorrs))

}
    }
}