const initialState=({
    loading:false,
    users:[],
    error:null
});

const userReducer=(state=initialState,action)=>{
    switch(action.type){
    case  "FETCH-USERS":
        return{...state,loading:true};

    case "FETCH-SUCCESS":
        return{loading:false,users:action.payload,error:null}

    case "FETCH-FAILURE":
        return{loading:false,users:[],error:action.payload}

        default:
            return state
}
}
export default userReducer