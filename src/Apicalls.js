import axios from "axios";
import base64 from 'react-native-base64';
import { testsmartpowerurl } from "./component/Auth/url";
import configuration from "./const/config";

export const getaccountinfo =  async (accountnumber) =>{
   try{
    let datas = JSON.stringify({});
    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: `${testsmartpowerurl}/api/customer/account/${accountnumber}`,
      headers: { 
        'Content-Type': 'application/json', 
        'Authorization': 'Basic ' + base64.encode(`${configuration.appuser}:${configuration.apppassword}`),
        'Cookie': 'session_id=4707bc96682e0f188d335d4fce9a0d412b846c1b'
      },
      data : datas
    };
    
    const response  = await axios.request(config);
    const {data} = response;
    console.log('data', data);
    if(data.error){
       throw new Error(data.error.message);

    }
    else if(data.result.error){
        throw new Error(data.result.error);

    }else{
        return data

    }   
   }
   catch(e){
    throw new Error(e.message);

   }
  
}




export const meterwhitelistingvalidate =  async (meternumber) =>{
   try{
    let datas = JSON.stringify({});
    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: `${testsmartpowerurl}/api/validate_meter/${meternumber}`,
      headers: { 
        'Content-Type': 'application/json', 
        'Authorization': 'Basic ' + base64.encode(`${configuration.appuser}:${configuration.apppassword}`),
        'Cookie': 'session_id=4707bc96682e0f188d335d4fce9a0d412b846c1b'
      },
      data : datas
    };
    
    const response  = await axios.request(config);
    const {data} = response;
    console.log('data', data);
    if(data.error){
       throw new Error(data.error.message);

    }
    else if(data.result.error){
        throw new Error(data.result.error);

    }else{
        return data

    }   
   }
   catch(e){
    throw new Error(e.message);

   }
  
}

export const accountseperation = async (customerid) =>{
  try{
 
let datas = JSON.stringify({});

let config = {
  method: 'post',
  maxBodyLength: Infinity,
  url: `${testsmartpowerurl}/api/acc_seperation/${customerid}`,
  headers: { 
    'Content-Type': 'application/json', 
    'Authorization': 'Basic ' + base64.encode(`${configuration.appuser}:${configuration.apppassword}`),
    'Cookie': 'session_id=9db3045f8f11474d07249a274bc5133af5395cbd'
  },
  data : datas
};

const response  = await axios.request(config);
const {data} = response;
if(data.error){
   throw new Error(data.error.message);

}
else if(data.result.error){
    throw new Error(data.result.error);

}else{
    return data

}   
  }
  catch(e){
    throw new Error(e.message);

  }

}

export const metercapture = async (input) =>{
  try{
   
   console.log('today', input);
 /*
var datas = JSON.stringify({
  "params": {
    "is_acc_seperated": false,
    "meter_id": 728804,
    "customer_id": 523,
    "meter_seal_number": "77722929",
    "latitude": 58.9,
    "longitude": -2.9202,
    "installation_time": "2023-05-16 13:07:19",
    "subcontractor_id": 3,
    "sep_customer_acc": 729922,
    "sep_customer_name": "jhsjska",
    "customer_phone": 3939302
  }
});
*/
var datas = JSON.stringify({
  "params": {
    "is_acc_seperated": input.is_acc_seperated,
    "meter_id": 728804,
    "customer_id": input .customer_id,
    "meter_seal_number": input.meter_seal_number,
    "latitude": input.latitude,
    "longitude": input.longitude,
    "installation_time": input.installation_time,
    "subcontractor_id": input.subcontractor_id,
    "sep_customer_acc": input.sep_customer_acc,
    "sep_customer_name": input.sep_customer_name,
    "customer_phone": input.customer_phone
  }
});
console.log('datas', datas);
var config = {
  method: 'post',
  url: `${testsmartpowerurl}/api/meter_capture`,
  headers: { 
    'Authorization': 'Basic ' + base64.encode(`${configuration.appuser}:${configuration.apppassword}`),
    'Content-Type': 'application/json', 
    'Cookie': 'session_id=994b1ce53cc0859a02757b2fbd2358ef4061f1ca'
  },
  data : datas
};

const response =await axios(config)
const {data} = response;
if(data.error){
   throw new Error(data.error.message);

}
else if(data.result.error){
    throw new Error(data.result.error);

}else{
    return data

}   

  }
  catch(e){
    console.log(e.message);
    throw new Error(e.message);

  }

}