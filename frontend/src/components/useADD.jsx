import axios from "axios";

const useADD = (setData,data)=>{

    const formData = (e)=>{
        e.preventDefault();
        // console.log(e.target.name);
        
        switch(e.target.name){
            case "title" :
                setData(prev=>({...prev,"title":e.target.value}));
                break;
            case "createdOn" :
                setData(prev=>({...prev,"createdOn":e.target.value}));
                break;
            case "status" :
                setData(prev=>({...prev,"status":e.target.value}));
                break;
            default : 
                console.log("No input found")

        }
    }
    const formSubmit = async (e)=>{
        e.preventDefault();
        await axios.post('http://localhost:3000/todo/api/add_todo', {data})

    }
    return {formData, formSubmit}
}

export default useADD;