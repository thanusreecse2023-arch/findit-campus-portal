import { API_ROOT as API } from "../config/api";
async function call(path,options={}) {
 const res=await fetch(API+path,{headers:{"Content-Type":"application/json",...(options.headers||{})},...options});
 const body=await res.json().catch(()=>({}));
 if(!res.ok)throw new Error(body.message||"API request failed. Please check the backend terminal.");
 return body.data;
}
export const getItems=()=>call("/items");
export const addItem=item=>call("/items",{method:"POST",body:JSON.stringify(item)});
export const updateItem=(id,changes)=>call(`/items/${id}`,{method:"PUT",body:JSON.stringify(changes)});
export const deleteItem=id=>call(`/items/${id}`,{method:"DELETE"});
export const getLostReports=()=>call("/reports");
export const addLostReport=report=>call("/reports",{method:"POST",body:JSON.stringify(report)});

