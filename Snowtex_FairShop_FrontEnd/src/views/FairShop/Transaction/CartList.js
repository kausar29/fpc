import React, { useState, useRef ,  useEffect, useContext } from 'react';
import instance from "src/axios/axiosHeader"; 
import GlobalValue from "src/GlobalValue";  
import { toast } from "react-toastify";  
import { Link } from 'react-router-dom'; 
import MemberInfo from './MemberInfo';  
import ToastLoad from "src/reusable/ToastLoad";
import OTPInput from "./OTPInput"; 
import { useHistory } from 'react-router-dom';

function CartList() {
  const history = useHistory(); 
  const [isExceedingBalance, setIsExceedingBalance] = useState(false);
  const [memberObj, setMemberObj] = useState({});  
  const [errorText, setErrorText] = useState("");  
  const globalValue = useContext(GlobalValue);
  const [cart, setCart] = useState({});

  const [command, setCommand] = useState('');
  const [otpResult, setOtpResult] = useState('');
  const [timer, setTimer] = useState(0);

  const [isSubmit, setIsSubmit] = useState(false); 

  const [otpNbr, setOtpNbr] = useState("");
  const [otpNbrReferId, setOtpNbrReferId] = useState("");

  useEffect(() => {
    try {
      const cartString = localStorage.getItem('cart');
      if (cartString) {
        setCart(JSON.parse(cartString)); 
      }
  // member info 
      const membershipno = localStorage.getItem('membershipno'); 
      if (membershipno) {
        const jeson = JSON.parse(membershipno);
        setMemberObj(jeson);  
      }
      checkBalanceBeforeSubmit(); 
    } catch (error) {
      setCart({}); 
    }
  }, []); 


  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]); 

  const addToCart = (item, qty) => {
    setCart((prevCart) => {
      const updatedCart = { ...prevCart };
      if (updatedCart[item.code]) {
        updatedCart[item.code].quantity = qty;
        updatedCart[item.code].totalPrice = updatedCart[item.code].quantity * item.rate;
      } else {
        updatedCart[item.code] = {
          ...item, 
          name: item.label,
          rate: item.rate,
          quantity: qty, 
          totalPrice: item.rate,
        };
      }
      localStorage.setItem('cart', JSON.stringify(updatedCart)); 
      return updatedCart;
    });
    console.log(cart); 
  };

  const handleIncrease = (code) => {
    const updatedCart = { ...cart };
     if(updatedCart[code].limitqty > 0 )
     {
      toast.warning("This item is restricted by Qty!!"); 
       return 
    }
    updatedCart[code].quantity_ += 1;
    updatedCart[code].totalPrice = updatedCart[code].quantity_ * updatedCart[code].rate;
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart)); 
    checkBalanceBeforeSubmit();
  };
  
  const handleDecrease = (code) => {
    const updatedCart = { ...cart };
    if (updatedCart[code].quantity_ > 1) {
      updatedCart[code].quantity_ -= 1;
      updatedCart[code].totalPrice = updatedCart[code].quantity_ * updatedCart[code].rate;
      setCart(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart));  
      checkBalanceBeforeSubmit();
    }
  };

  const handleDelete = (code) => {
    const updatedCart = { ...cart };
    delete updatedCart[code]; // Remove item by code
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    toast.error("Item removed from cart.");
    checkBalanceBeforeSubmit();
  };

/*
  const sendOtp = async(cartAmount)=>{
    instance.post(`fsm_transaction/getotp/${memberObj.mobilenumber}/${globalValue.userid}/${cartAmount}`)
    .then((res) => {
      if (res.data.res.id == 1) {
        debugger; 
        startCountdown();
        setIsSubmit(true);  
        //console.log(res.data.res.result);
        setOtpNbr(res.data.res.result);
        setOtpNbrReferId(res.data.res.referid);
        setCommand('reset-' + Date.now());
      } else toast.warning(res.data.res.result);
      //window.location.reload();
    });
  }
*/


  
  const handleSubmit = async () => {
    debugger;
    setOtpNbr('');
    setOtpNbrReferId(''); 

    const cartAmount = Object.values(cart) .reduce((sum, item) => sum + parseFloat(item.quantity_*item.rate), 0); 
  if(cartAmount> memberObj.balance){
    setErrorText("Your Order Amount is excess your balance amount.") ; 
    return ; 
  }
       //sendOtp(cartAmount); 
       SaveInvoice();
  };

  const checkBalanceBeforeSubmit = () => {
    debugger; 
    const cartString = localStorage.getItem('cart');
    if (cartString) {
          const cartAmount = Object.values(JSON.parse(cartString)).reduce(
          (sum, item) => sum + parseFloat(item.quantity_*item.rate),
          0
          );
          const membershipno = localStorage.getItem('membershipno'); 
          if (cartAmount > JSON.parse(membershipno).balance) {
          setErrorText("Your order amount exceeds your balance.");
          setIsExceedingBalance(true);
          return true;
          }
          setErrorText(""); 
          setIsExceedingBalance(false);
          return false;
       }
           setIsExceedingBalance(false); 
      return false  
};

const handleOTPComplete = async(otpValue) => {
  setOtpResult(otpValue);
  console.log(otpValue);
      debugger; 
      if(otpValue.length === 6 && timer > 0  ){

    if(otpValue !==otpNbr ){
      toast.warning("OTP Does not Match.  Please enter valid OTP !");
      return ; 
    }
       const cartString = localStorage.getItem('cart');
    const cartAmount = Object.values(JSON.parse(cartString)).reduce(
      (sum, item) => sum + parseFloat(item.quantity_*item.rate),
      0
      ); 

      if (cartString) {
                const cartArray = Object.entries(cart).map(([code, i]) => {
                  return {
                    "id": 0,
                    "itemid": i.value,
                    "barcode": i.barcode,
                    "itemcode": i.code,
                    "itemname": i.label, 
                    "itemdescription": i.label,
                    "weightremarks": "",
                    "weight": i.weight,
                    "salerate": i.rate,
                    "localrate": i.localrate,
                    "quantity": i.quantity_,
                    "requestedqty": i.quantity_,
                    "discount": 0,
                    "discountamount": 0,
                    "amount":  i.quantity_ * i.rate  
                  };
                });

                const data = {
                  active: 1, 
                  comments:"", 
                  createdon: new Date(), 
                  lastmodifiedon: new Date(),
                  transactiondate:new Date(),  
                  "ssogno": 1,
                  "storeid": 3,
                  "locationid": 0,
                  "transactiontype":2, 
                  "requistiontype": 0,
                  "memberid": memberObj.id,
                  "membershipno": (memberObj.id).toString(), 
                  "mobilenumber": memberObj.mobilenumber,
                  "membername": memberObj.membername,
                  "address": memberObj.address,
                  "otpreferid": otpNbrReferId,  
                  "membertype": memberObj.membertype,
                  "paymentmode": 0,
                  "memberbalance": memberObj.balance,
                  "totalamount": cartAmount, 
                  "paidamount": 0,
                  "dueamount":cartAmount,
                  "discountamount": 0,
                  "completed": 0,
                  "adminyesno": 0,
                  "itemgroupid": 0,
                  "payrollid": memberObj.payrollid,
                  "payrollconnectid": memberObj.payrollconnectid,
                  "dataList": cartArray 
                } 
                var fdata = { ...data, ...globalValue };
               
                console.log(fdata);
                try {
                  const response = await instance.post("FpcApps/SaveInvoiceList", fdata);
                  debugger; 
                  const res = response.data.res; 
                  console.log('response',response.data.res); 
                  if (parseInt(res.resultID) > 0) { 
                    toast.success(res.message);
                    localStorage.setItem('cart','{}'); 
                     // Navigate after 3 seconds
                      setTimeout(() => {
                        history.push('/fairshop/transaction/requisition-list'); 
                      }, 2000);
                  } else if (parseInt(res.resultID) === 0) {
                    toast.error(res.message);
                  } else if (parseInt(res.resultID) === -1) {
                    toast.warning(res.message); 
                  } else {
                    toast.error(res.Error); 
                  }
                } catch (error) {
                  console.error("Error during API call:", error);
                  toast.error("An error occurred while processing the request."); 
                }
          } 
      }
}; 

const SaveInvoice = async() => {
  
     const cartString = localStorage.getItem('cart');
    const cartAmount = Object.values(JSON.parse(cartString)).reduce(
      (sum, item) => sum + parseFloat(item.quantity_*item.rate),
      0
      ); 
      if (cartString) {
                const cartArray = Object.entries(cart).map(([code, i]) => {
                  return {
                    "id": 0,
                    "itemid": i.value,
                    "barcode": i.barcode,
                    "itemcode": i.code,
                    "itemname": i.label, 
                    "itemdescription": i.label,
                    "weightremarks": "",
                    "weight": i.weight,
                    "salerate": i.rate,
                    "localrate": i.localrate,
                    "quantity": i.quantity_,
                    "requestedqty": i.quantity_,
                    "discount": 0,
                    "discountamount": 0,
                    "amount":  i.quantity_ * i.rate  
                  };
                });

                const data = {
                  active: 1, 
                  comments:"", 
                  createdon: new Date(), 
                  lastmodifiedon: new Date(),
                  transactiondate:new Date(),  
                  "ssogno": 1,
                  "storeid": 3,
                  "locationid": 0,
                  "transactiontype":2, 
                  "requistiontype": 0,
                  "memberid": memberObj.id,
                  "membershipno": (memberObj.id).toString(), 
                  "mobilenumber": memberObj.mobilenumber,
                  "membername": memberObj.membername,
                  "address": memberObj.address,
                  "otpreferid": 0,  
                  "membertype": memberObj.membertype,
                  "paymentmode": 0,
                  "memberbalance": memberObj.balance,
                  "totalamount": cartAmount, 
                  "paidamount": 0,
                  "dueamount":cartAmount,
                  "discountamount": 0,
                  "completed": 0,
                  "adminyesno": 0,
                  "itemgroupid": 0,
                  "payrollid": memberObj.payrollid,
                  "payrollconnectid": memberObj.payrollconnectid,
                  "dataList": cartArray 
                } 
                var fdata = { ...data, ...globalValue };
               
                console.log(fdata);
                try {
                  const response = await instance.post("FpcApps/SaveInvoiceList", fdata);
                  debugger; 
                  const res = response.data.res; 
                  console.log('response',response.data.res); 
                  if (parseInt(res.resultID) > 0) { 
                    toast.success(res.message);
                    localStorage.setItem('cart','{}'); 
                     // Navigate after 3 seconds
                      setTimeout(() => {
                        history.push('/fairshop/transaction/requisition-list'); 
                      }, 1000);
                  } else if (parseInt(res.resultID) === 0) {
                    toast.error(res.message);
                  } else if (parseInt(res.resultID) === -1) {
                    toast.warning(res.message); 
                  } else {
                    toast.error(res.Error); 
                  }
                } catch (error) {
                  console.error("Error during API call:", error);
                  toast.error("An error occurred while processing the request."); 
                }
          } else{
             toast.error("Add Item Before Save."); 
          }
}; 

/*
const resetOTP = () => {
  const cartString = localStorage.getItem('cart');
  const cartAmount = Object.values(JSON.parse(cartString)).reduce(
    (sum, item) => sum + parseFloat(item.quantity_*item.rate),
    0
    ); 
  sendOtp(cartAmount);  
};
*/



// const startCountdown = () => {
//   setTimer(180);  
//   setCommand('reset-' + Date.now()); 
// };

  return (
    <div>
            <ToastLoad />
      <div style ={{ width: '70%', minWidth:"700px", margin:"auto"}}>
        <MemberInfo member={memberObj}   /> 
      </div>
      
      <table border="0" cellPadding="3" style={{ width: '70%', minWidth:"600px", textAlign: 'left', margin:"auto" , background:"white", fontSize:"14px" }}>
        <thead>
          <tr   style={{fontSize:"16px", background:"rgb(60, 141, 188)", color:"white"}}>
            <th style={{fontSize:"15px"}}></th>
            <th style={{fontSize:"15px" , width:"70px"}}></th>
            <th style={{fontSize:"15px"}}></th>
            <th style={{fontSize:"15px" , textAlign:"right"}}>Stock</th>
            <th style={{fontSize:"15px", width:"50px"}}>Unit</th>
            <th style={{fontSize:"15px" , textAlign:"right"}}>Price</th>
            <th style={{fontSize:"15px" , textAlign:"center" }}>Quantity</th>
            <th style={{fontSize:"15px" , textAlign:"right", paddingRight:"8px"}}>Total Price</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(cart).map(([code, item], index) => (
            <tr key={code} style={{ borderBottom:"1px solid #ccc"}}>
              <td style={{fontSize:"13px" , fontWeight:"bold", textAlign:"center"}}>{index+1}</td>
              <td style={{fontSize:"13px" , fontWeight:"bold" , textAlign:"center"}}>
              <img
            src={`data:image/jpeg;base64,${item.productImagebase64}`}
            alt={item.label}
            style={{  height: '70px', width:"70px",objectFit: 'cover'}}
          />
              </td>
              <td style={{fontSize:"14px" , paddingLeft:"10px"}}>
              <span style={{ fontWeight:"500"}}>{item.name}
                </span>   <br></br>
                <span style={{color:"#818181",  padding:"2px 0px", textShadow:"0px 0px 4pxrgb(248, 248, 245)" , fontWeight:"bold"}}>
                  { item.maxOrderQty>0 && (
                    <>
                      <span style={{fontSize:"11px"}}> Max Order Limit Qty : {item.maxOrderQty} </span> , 
                       <span style={{fontSize:"11px"}}> Already Order Qty : {item.alreadyOrderedQty} </span>    
                       <br></br> 
                    </>
                  )

                  }
                     <button
                      onClick={() => handleDelete(code)}
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: 'red', 
                        padding: 0, 
                        fontSize: '13px', 
                        cursor: 'pointer' 
                      }}
                    >
                      <i className="fa fa-trash"></i> Remove
                    </button>
                </span>
                </td>
               <td style={{fontSize:"12px" , fontWeight:"bold" , textAlign:"right", paddingRight:"8px"}}>{item.quantity}</td>
              <td style={{fontSize:"12px" , paddingLeft:"10px" , fontWeight:"bold"}}>{item.description}</td>
              <td style={{fontSize:"12px", textAlign:"right" , paddingRight:"8px"}}>
              {parseFloat(item.rate).toFixed(2)}
            </td>
              <td style={{fontSize:"13px", textAlign:"center" , minWidth:"155px"}}>
                    <button style={{padding:"7px 10px" , display: isSubmit ? 'none' : 'inline-block'}} disabled ={item.limitqty>0 || item.quantity_ ===1 || isSubmit}  className='btn  btn-info'  onClick={() => handleDecrease(code)}  > <i className="fa fa-minus"></i>
                    </button>
                      <input
                        className='form-control d-inline-block'
                        type="text"
                        value={item.quantity_}
                        readOnly
                        style={{ width: '45px', textAlign: 'center', margin: '0 2px' , fontSize:"14px", padding:"2px" }}
                      />
                      <button style={{padding:"7px 10px" , display: isSubmit ? 'none' : 'inline-block'}}  disabled ={item.limitqty>0 || (item.quantity_+item.alreadyOrderedQty>= item.maxOrderQty && item.maxOrderQty >0)
                         || item.quantity_ >= item.quantity || isSubmit }  className='btn  btn-primary' onClick={() => handleIncrease(code)}>
                        <i className="fa fa-plus"></i>
                      </button>
                      </td>
                <td style={{fontSize:"13px", fontWeight:"bold", textAlign:"right", paddingRight:"8px"}}>
                {parseFloat(item.quantity_* item.rate  ).toFixed(2)}  
                </td>
            </tr>
          ))}
            <tr>
              <td colSpan="7" style={{ textAlign: "right", fontWeight: "bold", fontSize: "14px", paddingRight: "8px", minHeight:"120px" }}>
                    Total Amount:
              </td>
              <td style={{ textAlign: "right", fontWeight: "bold", fontSize: "14px", paddingRight: "8px" }}>
                  {Object.values(cart)
                  .reduce((sum, item) => sum + parseFloat(item.quantity_* item.rate ), 0)
                  .toFixed(2)}
              </td>
            </tr>
            <tr>
            <td colSpan="8" className='text-danger' style={{ textAlign: "center" , fontSize:"15px"}}>
                    {errorText && (
                      <div style={{padding:"8px", border:"1px solid #ffd6b9", background:"rgb(255 237 215)"}}>
                      <strong>  ⚠️ Warning:</strong>
                          <span style={{padding:"8px 12px", fontWeight:"400", fontSize:"12px"}}>
                      {errorText} 
                          </span>
                      </div>
                    )}
            </td>
          </tr>
            <tr>
            <td colSpan="8" style={{ textAlign: "right", paddingRight: "8px" }}>
              {isSubmit && (
                        <div>
                        {/* <div style={{display:"flex", textAlign:"center" , justifyContent:"center", alignItems:"center"}}>
                          <OTPInput command={command} onComplete={handleOTPComplete} />
                          <button className="btn btn-warning" onClick={resetOTP} style={{marginLeft:"12px", color:"black", fontSize:"14px" , boxShadow:"none"}}>Re-send OTP</button> 
                      
                      </div> */}
                      <div style={{display:"flex", textAlign:"center" , justifyContent:"center", alignItems:"center", paddingTop:"8px"}}>
                            <div style={{ fontWeight: '500', fontSize: '14px' , color:"rgb(239 84 6)" }}> Input OTP Within
                                      <span  style={{
                                          color: 'red',
                                          fontWeight: 'bold',
                                          fontSize: '14px',
                                          margin: '0 4px',
                                          padding: '2px 6px',
                                          backgroundColor: 'rgb(255 234 82)',
                                          borderRadius: '50%',
                                          display: 'inline-block',
                                          border:"1px solid #ccc"
                                        }} >{timer}</span>   Second's
                              </div>
                      </div>
                    </div>
              )}
              <div>
                {!isSubmit && (
               <button  disabled={isExceedingBalance || Object.keys(cart).length === 0}  onClick={handleSubmit}  className="btn btn-primary" style={{ padding: "6px 16px", fontSize: "14px", fontWeight: "bold" }}  >
                Submit Order
              </button>
                )}
              </div>
           
            </td>
          </tr>
  
          <tr>
            <td colSpan="8"  style={{ textAlign: "right"  , fontSize:"18px",  cursor: "pointer !important"    }}>
              <div style={{padding:"8px" , cursor:"pointer"  }}>
                <Link className="btn btn-outline-info " style={{boxShadow:"none", cursor: "pointer !important"   ,  border: "none !important"}}  to="/fairshop/transaction/add-to-cart">Add More Item... </Link>
              </div> 
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
export default CartList; 




