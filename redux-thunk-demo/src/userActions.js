export const userFetch=()=>{
    return async (dispatch)=>{
        dispatch({type:"FETCH-REQUEST"})

        try{
            const res=await fetch("https://jsonplaceholder.typicode.com/users")
            const data=await res.json()

            dispatch({type: "FETCH-SUCCESS",
                payload:data,
            })
        }catch(error){
            dispatch({type:"FETCH-FAIL",
                payload:error.message
            })
        }
    }
}