import React, { useState,useRef,useContext , useEffect } from "react"; 
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";   
import MemberInfo from './MemberInfo'; 
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";  
import { Modal, Button } from 'react-bootstrap'; 
import moment from "moment"; 

function OrderCollection() {
  const globalValue = useContext(GlobalValue);
  const [items, setitemlist] = useState([]);  
  const [selectedCategoryId, setSelectedCategoryId] = useState(0);  
  const [isExceedingBalance, setIsExceedingBalance] = useState(false);
  const [cart, setCart] = useState({});
  const [errorText, setErrorText] = useState(""); 
  const [isSubmit, setIsSubmit] = useState(false); 
  const [memberInfo, setMemberInfo] = useState({
    id: 0,
    membername: "",
    mobilenumber: "",
    address: "",
    membertype: 0,
    balance: 0,
    payrollid: 0,
    payrollconnectid: 0,
  });
const inputStyle = {
    width: "100%",
    height: "30px",
   
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
};  

  const [memberShipScanner, setMemberShipScanner] = useState("");
    let reqDelay = useRef(); 
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(''); 
      useEffect(() => {
        loadOrderCollection();
  }, []);

  const scanningItemAdd = (x, y) => {
     clearform(); 
    if (x != "") {
      clearTimeout(reqDelay.current);
     // 0004568591 // 0000621741
      reqDelay.current = setTimeout(() => {
          if (x.length == 10) {
             
            loadMemberShipFn(x, 1);
          }
      }, 100);
    }
  };

  const handleEnterKey = (x) => {
        clearform(); 
      debugger;
     console.log("Enter pressed. Employee ID:", selectedEmployeeId);
     loadMemberShipFn(x, 0);
};

    function barcodeAutoFocus(x) {
    document.getElementById(x)?.focus();
  }

    function loadMemberShipFn(x, y) {
      instance.post(  `fsm_transaction/getmembershipinformation/${x}/0/` + "?punchcardno=" + y )
        .then((res) => {
          debugger;
            //console.log(res.data.res)
            setMemberInfo(res.data.res);
            setMemberShipScanner("");
            barcodeAutoFocus("membershipcardno"); 
            GetFSMItemWithSalesRate(res.data.res); 
        });
    }

    const GetFSMItemWithSalesRate = (x)=>{
      debugger;
       instance .post( `FpcApps/GetFSMItemWithSalesRate/3/0/${x.id}/0`)  
      .then((res) => {
        debugger;
         console.log(res.data.res); 
         setSelectedCategoryId(0) ; 
         setitemlist(res.data.res); 
      });
    }

    const renderCategories = () => {
  return (
    <div style={{ display: 'flex', overflowX: 'auto', marginBottom: '15px' }}>
        <button
          key={0}
          style={{
            marginRight: '10px',
            padding: '3px 20px',
            backgroundColor: selectedCategoryId === 0 ? 'rgb(60, 141, 188)' : '#ddd',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            color:selectedCategoryId=== 0 ? 'white' : 'black'
          }}
          onClick={() => setSelectedCategoryId(0)} 
        >
           All ({items.reduce((acc, group) => acc + group.itemList.length, 0)})
        </button> 

      {items.map((group) => (
        <button
          key={group.itemgroupid}
          style={{
            marginRight: '10px',
            padding: '3px 20px',
            backgroundColor: group.itemgroupid === selectedCategoryId ? 'rgb(60, 141, 188)' : '#ddd',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            color:group.itemgroupid === selectedCategoryId ? 'white' : 'black'
          }}
          onClick={() => setSelectedCategoryId(group.itemgroupid)}
        >
          {group.itemgroupname} ({group.itemList.length})
        </button>
      ))}
    </div>
  );
};


const renderProducts = () => {
  const currentGroup = selectedCategoryId > 0?  items.find(group => group.itemgroupid === selectedCategoryId): 
  {
    itemgroupid: 0,
    itemgroupname: "All",
    itemList: items.flatMap(group => group.itemList) 
  }
  ;

  if (!currentGroup || currentGroup.itemList.length === 0) {
    return <p>No products found in this category.</p>;
  }
  return (
    <div className="products-container" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', lineHeight:"1.3rem" ,overflow:"auto", maxHeight:"calc(100vh - 370px)"}}>
      {currentGroup.itemList.map((item) => (
            ((item.maxOrderQty>0  && item.alreadyOrderedQty<item.maxOrderQty) || item.maxOrderQty==0 )      && (
                    <div 
                    key={item.value}
                    className="product"
                    style={{
                      border: '1px solid #ccc',
                      padding: '8px',
                      width: '160px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      background:"white",
                      // boxShadow:"0px 0px 4px #ccc"
                      position:"relative",
                      height:"255px"
                    }}
                  >
                    <img
                      src={`data:image/jpeg;base64,${item.productImagebase64}`}
                      alt={item.label}
                      style={{ width: '100%', height: '120px', objectFit: 'cover', marginBottom: '10px' }}
                    />
                    <p style={{ fontSize: '1rem', margin: '3px 0' , textAlign:"center", fontWeight:"500" , padding:"0px 0px", margin:"1px 0px"}}>
                    {item.label.length > 22 ? item.label.substring(0, 22) + '..' : item.label}
                    </p>
                    <p style={{ fontSize: '.9rem',  color:"#ff4d06", fontWeight:"500" , margin:"1px 0px" }}>Stock: {item.quantity} {item.description}</p>
                    <p style={{color:"maroon", textShadow:"0px 0px 1px black",fontSize: '.9rem' , padding:"0px 0px", margin:"1px 0px"}}>{item.itemgroupname}</p>

                    <p style={{ fontWeight: 'bold', fontSize: '1rem', }}>Price: Tk. <b style ={{ fontSize:"1.1em"}}>{item.rate}</b> 
                    <br></br> <strike style ={{color:"rgb(255, 77, 6)", fontSize:"1em"}} >Tk.{item.localrate}</strike>  {(((item.localrate-item.rate)*100)/item.localrate).toFixed(0)}%  </p>
         
                    <div style={{position:"absolute", bottom:"5px"}}>
                            {!cart[item.code] ? (
                      <button
                        onClick={() => addToCart(item, item.limitqty > 0 ?item.limitqty:1)}  
                        className="btn btn-info btn-sm" 
                        style={{ cursor: "pointer" , fontSize:"10px"}}
                      >
                        <i className="fa fa-shopping-cart"></i> Add to Cart 
                      </button>
                    ) : (
                      <div style={{ fontSize: '18px' }}>
                          <i className="fa fa-check-circle text-success" ></i>
                        </div>
                    )}
                   </div>
              
                  </div>
             ) 
      ))}
    </div>
  );
}; 


  const addToCart = (item, qty) => {
    setCart((prevCart) => {
      const updatedCart = { ...prevCart };
      if (updatedCart[item.code]) {
        updatedCart[item.code].quantity_ = qty;
        updatedCart[item.code].totalPrice = updatedCart[item.code].quantity_ * item.rate;
      } else {
        updatedCart[item.code] = {
          ...item, 
          name: item.label,
          rate: item.rate,
          quantity_: qty, 
          totalPrice: item.rate,
        };
      }
      checkBalanceBeforeSubmit(updatedCart);
      return updatedCart;
    });
    console.log(cart); 

  };  

  
const handleDelete = (code) => {
    const updatedCart = { ...cart };
    delete updatedCart[code]; 
    setCart(updatedCart);
    toast.error("Item removed from cart.");
    checkBalanceBeforeSubmit(updatedCart);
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
    checkBalanceBeforeSubmit(updatedCart);
  };
  
  const handleDecrease = (code) => {
    const updatedCart = { ...cart };
    if (updatedCart[code].quantity_ > 1) {
      updatedCart[code].quantity_ -= 1;
      updatedCart[code].totalPrice = updatedCart[code].quantity_ * updatedCart[code].rate;
      setCart(updatedCart);
      checkBalanceBeforeSubmit(updatedCart);
    }
  };


    const checkBalanceBeforeSubmit = (cart) => {
    debugger; 
    const cartString = cart;
    if (cartString) {
          const cartAmount = Object.values(cartString).reduce(
          (sum, item) => sum + parseFloat(item.quantity_*item.rate),
          0
          );
          if (cartAmount > memberInfo.balance) {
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


  const handleSubmit = async () => {
    setIsSubmit(true); 
    debugger;
    const cartAmount = Object.values(cart) .reduce((sum, item) => sum + parseFloat(item.quantity_*item.rate), 0); 
  if(cartAmount> memberInfo.balance){
    setErrorText("Your Order Amount is excess your balance amount.") ; 
    return ; 
  }
            debugger; 
            const cartString = cart; 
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
                        "memberid": memberInfo.id,
                        "membershipno": (memberInfo.id).toString(), 
                        "mobilenumber": memberInfo.mobilenumber,
                        "membername": memberInfo.membername,
                        "address": memberInfo.address,
                        "otpreferid": 0,  
                        "membertype": memberInfo.membertype,
                        "paymentmode": 0,
                        "memberbalance": memberInfo.balance,
                        "totalamount": cartAmount, 
                        "paidamount": 0,
                        "dueamount":cartAmount,
                        "discountamount": 0,
                        "completed": 0,
                        "adminyesno": 0,
                        "itemgroupid": 0,
                        "payrollid": memberInfo.payrollid,
                        "payrollconnectid": memberInfo.payrollconnectid,
                        "dataList": cartArray ,
                        "orderfrom":3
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
                           clearform(); 
                           loadOrderCollection();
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
  };


  const clearform = ()=>{
                setCart({});
                setMemberInfo({    id: 0,
                membername: "",
                mobilenumber: "",
                address: "",
                membertype: 0,
                balance: 0,
                payrollid: 0,
                payrollconnectid: 0,});
                setitemlist([]); 
                setSelectedCategoryId(0);  
                setIsExceedingBalance(false);
                setErrorText(""); 
                setIsSubmit(false); 
                barcodeAutoFocus("membershipcardno"); 
                setSelectedEmployeeId(''); 
  }

  

    // New To tab 
    
const [orderCollection, setorderCollection] = useState([]);
const [activeTab, setActiveTab] = useState("home");  
const handleTabClick = (e, tabId) => {
e.preventDefault(); 
setActiveTab(tabId);
};

const [selectedOrder,setSelectedOrder] = useState({}); 
const [orderDetails,setOrderDetails] = useState([]); 

const [showTop100Modal, setShowTop100Modal] = useState(false);  
const handleTop100Close = () => {
setShowTop100Modal(false);
};

const loadOrderCollection = () => {
  setorderCollection([]); 
  const fromDate = document.getElementById("txtFromDate_2").value;
  const toDate = document.getElementById("txtToDate_2").value;
  instance.get( `common/GetOrderListUserWise?fromDate=${fromDate}&ToDate=${toDate}&userid=${globalValue.userid}` )    
  .then((res) => {
    console.log('loadOrderCollection',res.data.res);  
    setorderCollection(res.data.res);      
  });
};

const viewOrder =(item)=>{
     const parsedDetails = JSON.parse(item.Details); 
    setOrderDetails(parsedDetails); 
    setSelectedOrder(item); 
    setShowTop100Modal(true); 
}

  return (
    <div>
      <ToastLoad />
     <ul className="nav nav-tabs" id="myTab" role="tablist" >
                <li className="nav-item" role="presentation">
                  <a
                    className={`nav-link ${activeTab === "home" ? "active" : ""}`}
                    id="home-tab"
                    href="#home"
                    role="tab"
                    aria-controls="home"
                    aria-selected={activeTab === "home" ? "true" : "false"}
                    onClick={(e) => handleTabClick(e, "home")}
                  >
                  Create Order
                  </a>
                </li>
                <li className="nav-item" role="presentation">
                  <a
                    className={`nav-link ${activeTab === "profile" ? "active" : ""}`}
                    id="profile-tab"
                    href="#profile"
                    role="tab"
                    aria-controls="profile"
                    aria-selected={activeTab === "profile" ? "true" : "false"}
                    onClick={(e) => handleTabClick(e, "profile")}
                  >
                   Order List 
                  </a>
                </li>
        
              </ul>
              <div className="tab-content" id="myTabContent">
                   {/* Tab- 1 */}
                <div
                  className={`tab-pane fade ${activeTab === "home" ? "show active" : ""}`}
                  id="home"
                  role="tabpanel"
                  aria-labelledby="home-tab"
                >
                  <div id="accordion">
                    <div className="card-body">
                        <div className="row"  style={{background:"white",padding:"5px 5px"}}>
                            <div className="col-md-3" >
                                      <div style={{display:"flex", marginTop:"0px"}}>
                                    <label style={{fontWeight:"bold", width:"200px"}} ><b>Member Scanner: </b> </label>
                                <input
                                    type="text"
                                    id="membershipcardno"
                                    placeholder="Scan member card..........."
                                    style={inputStyle}
                                    onChange={(e) => {
                                    setMemberShipScanner(e.target.value);
                                    scanningItemAdd(e.target.value, 2);
                                    }}
                                    autocomplete="off"
                                    value={memberShipScanner}
                                />
                              </div>

                          <div style={{display:"flex",marginTop:"5px" }}>
                                <label style={{fontWeight:"bold", width:"200px"}} ><b>Employee Id :</b> </label>
                                <input
                                  type="text" 
                                  id="printerName" 
                                    placeholder="input card No then Press Enter.."
                                  style={inputStyle} 
                                  onChange={(e) => setSelectedEmployeeId(e.target.value)} 
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      handleEnterKey(e.target.value); // Call your method here
                                    }
                                  }}
                                  autoComplete="off" 
                                  value={selectedEmployeeId}
                                />
                          </div>
                                <div style={{textAlign:"right"}}>
                                    <button className="btn btn-info " style={{boxShadow:"none" }} onClick={clearform}>
                                    Clear
                                </button>
                                </div>
                            </div>
                            {memberInfo.id>0 && (
                            <div className="col-md-9" style={{ padding: "0px 0px", margin: "0px 0px" }}>
                            <MemberInfo member={memberInfo} />
                            </div>
                            )}

                        </div>
                        <div className="row" style={{paddingTop:"8px"}}>
                            {memberInfo.id>0 && (
                                          <>
                                          <div className="col-md-8" style={{paddingLeft:"0px", paddingRight:"0px", background:"white"}}>
                                                        <div style={{border:"1px solid #ddd", borderRadius:"8px", padding:"10px"}}>
                                                            {renderCategories()}
                                                            {renderProducts()} 
                                                        </div>
                                                        
                                                      </div>
                                                      <div className="col-md-4" style={{paddingLeft:"16px", paddingRight:"0px"}}>
                                                        <div style={{border:"0px solid #ccc", padding:"0px 0px", overflow:"auto", maxHeight:"calc(100vh - 280px)"}}>
                                            <table border="0" cellPadding="2" style={{ width: '100%', textAlign: 'left', margin:"auto" , background:"white", fontSize:"10px" }}>
                                              <thead>
                                                <tr   style={{fontSize:"11px", background:"rgb(60, 141, 188)", color:"white"}}>
                                                  <th style={{fontSize:"11px"}}></th>
                                                  <th style={{fontSize:"11px" , width:"50px"}}></th>
                                                  <th style={{fontSize:"11px", width:"200px"}}></th>
                                                  <th style={{fontSize:"11px" , textAlign:"right"}}>Stock</th>
                                                  {/* <th style={{fontSize:"11px", width:"30px"}}>Unit</th> */}
                                                  <th style={{fontSize:"11px" , textAlign:"right", width:"30px"}}>Price</th>
                                                  <th style={{fontSize:"11px" , textAlign:"center" }}>Quantity</th>
                                                  <th style={{fontSize:"11px" , textAlign:"right", paddingRight:"8px", maxWidth:"20px"}}>Total</th>
                                                </tr>
                                              </thead>
                                              <tbody>
                                                {Object.entries(cart).map(([code, item], index) => (
                                                  <tr key={code} style={{ borderBottom:"1px solid #ccc"}}>
                                                    <td style={{fontSize:"11px" , fontWeight:"bold", textAlign:"center"}}>{index+1}</td>
                                                    <td style={{fontSize:"11px" , fontWeight:"bold" , textAlign:"center"}}>
                                                    <img
                                                  src={`data:image/jpeg;base64,${item.productImagebase64}`}
                                                  alt={item.label}
                                                  style={{  height: '40px', width:"40px" , objectFit: 'cover'}}
                                                />
                                                    </td>
                                                    <td style={{fontSize:"10px" , paddingLeft:"5px", width:"250px"}}>
                                                    <span style={{ fontWeight:"500"}}>{item.name.length > 30 ? item.name.slice(0, 35) + '..' : item.name}
                                                      </span>   <br></br>
                                                      <span style={{color:"#818181",  padding:"2px 0px", textShadow:"0px 0px 4pxrgb(248, 248, 245)" , fontWeight:"bold"}}>
                                                        { item.maxOrderQty>0 && (
                                                          <>
                                                            <span style={{fontSize:"10px"}}> Max  Limit Qty: {item.maxOrderQty} </span> , 
                                                              <span style={{fontSize:"10px"}}> Already Order: {item.alreadyOrderedQty} </span>    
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
                                                              fontSize: '10px', 
                                                              cursor: 'pointer' 
                                                            }}
                                                          >
                                                            <i className="fa fa-trash"></i> Remove 
                                                          </button>
                                                      </span>
                                                      </td>
                                                    <td style={{fontSize:"9px" , textAlign:"right", paddingRight:"5px",  fontWeight:"400", width:"50px"}}>{item.quantity} {item.description}</td>
                                                    {/* <td style={{fontSize:"9px" , paddingLeft:"10px" }}>{item.description}</td> */}
                                                    <td style={{fontSize:"10px", textAlign:"right" , paddingRight:"2px", fontWeight:"bold"}}>
                                                    {parseFloat(item.rate).toFixed(2)}
                                                  </td>
                                                    <td style={{fontSize:"13px", textAlign:"center" , minWidth:"114px",}}>
                                                          <button style={{padding:"6px 4px" , display: isSubmit ? 'none' : 'inline-block'}} disabled ={item.limitqty>0 || item.quantity_ ===1 || isSubmit}  className='btn  btn-info'  onClick={() => handleDecrease(code)}  > <i className="fa fa-minus"></i>
                                                          </button>
                                                            <input
                                                              className='form-control d-inline-block'
                                                              type="text"
                                                              value={item.quantity_}
                                                              readOnly
                                                              style={{ width: '30px', textAlign: 'center', margin: '0 1px' , fontSize:"14px", padding:"0px" }}
                                                            />
                                                            <button style={{padding:"6px 4px" , display: isSubmit ? 'none' : 'inline-block'}}  disabled ={item.limitqty>0 || (item.quantity_+item.alreadyOrderedQty>= item.maxOrderQty && item.maxOrderQty >0)
                                                                || item.quantity_ >= item.quantity || isSubmit }  className='btn  btn-primary' onClick={() => handleIncrease(code)}>
                                                              <i className="fa fa-plus"></i>
                                                            </button>
                                                            </td>
                                                      <td style={{fontSize:"11px", fontWeight:"bold", textAlign:"right", paddingRight:"8px", maxWidth:"20px"}}>
                                                      {parseFloat(item.quantity_* item.rate  ).toFixed(2)}  
                                                      </td>
                                                  </tr>
                                                ))}
                                                  <tr>
                                                    <td colSpan="6" style={{ textAlign: "right", fontWeight: "bold", fontSize: "12px", paddingRight: "8px", minHeight:"120px" }}>
                                                          Total Amount:
                                                    </td>
                                                    <td style={{ textAlign: "right", fontWeight: "bold", fontSize: "11px", paddingRight: "8px" }}>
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
                                                    <div>
                                                      {!isSubmit && (
                                                      <button  disabled={isExceedingBalance || Object.keys(cart).length === 0}  onClick={handleSubmit}  className="btn btn-primary" style={{ padding: "6px 16px", fontSize: "14px", fontWeight: "bold" }}  >
                                                      Submit Order
                                                    </button>
                                                      )}
                                                    </div>
                                                  </td>
                                                </tr>

                                              
                                              </tbody>
                                            </table>
                                                        
                                                        </div>
                                                      </div>
                                          </>

                  )}
                        
                    </div>
                    </div>
                  </div>
                </div>

                      {/* Tab- 2 */}
                <div
                  className={`tab-pane fade ${activeTab === "profile" ? "show active" : ""}`}
                  id="profile"
                  role="tabpanel"
                  aria-labelledby="home-tab"
                  
                >
                

                   <div  style={{ margin:"auto", minHeight:"50px",padding:"5px", marginTop:"8px"}}>
                     <div className="row">
                            <div className="col-lg-12 text-right">
                            <div className="d-flex justify-content-end align-items-center" style={{ paddingLeft: "10px" }}>
                     
                              <div className="d-flex align-items-center">
                                <label className="mr-1 font-weight-bold" style={{minWidth:"50px"}}>From: </label>
                                <input type="date" id="txtFromDate_2" className="form-control" style={{ fontSize: "12px", height: "35px", minWidth: "220px" }} />
                              </div>
                              <div className="d-flex align-items-center">
                                <label className="mr-1 font-weight-bold" style={{minWidth:"50px"}}>To: </label>
                                <input type="date" id="txtToDate_2" className="form-control" style={{ fontSize: "12px", height: "35px", minWidth: "220px" }} />
                              </div>
                              <button type="button"  onClick={loadOrderCollection}  className="btn btn-primary">
                                <i className="fa fa-search"></i> Search 
                              </button>
                            </div>
                          </div>
                     </div>
                  </div>
                <div style={{maxHeight:"calc(100vh - 250px)", overflow:"auto"  ,background:"white" }}>
                <table cellPadding={3} className="table  table-hover" style={{ margin: "auto"  , background:"white", borderCollapse:"collapse"} }>
                  <thead style={{position:"sticky", top:"-0.5px"}}>
                      <tr style={{ fontSize: "14px", background: "rgb(60, 141, 188)", color:"white", fontWeight: "bold" }}>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>#</th>
                            <th style={{fontSize:"14px",  fontWeight:"bold"}}>Invoice No</th>
                          <th style={{fontSize:"14px",  fontWeight:"bold"}}>Transaction Date</th>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Employee</th>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Emp Code</th>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Designation</th>  
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Mobile No</th>  
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Address</th> 
                  
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Total Item</th>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Total Amount</th>
                       <th style={{fontSize:"14px",  fontWeight:"bold"}}>Status</th>
                       <th style={{fontSize:"14px",  fontWeight:"bold"}}>View</th>
                      </tr>
                  </thead>
                  <tbody style={{marginTop:"4px"}}>
                      {orderCollection .map((item, index) => (
                        <tr   key={index} style={{cursor:"pointer"}} title="Click To view Details"  >
                        <td  style={{fontSize:"12px"}}>#{index + 1}</td>
                         <td  style={{fontSize:"12px", textAlign:"left"}}>{item.DeliverySlipNo}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.TransactionDate}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.MemberName}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.EmpCode}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.DesignationName}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.MobileNumber}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.Address}</td>
              
                        <td  style={{fontSize:"12px", fontWeight:"bold"}}>{parseFloat(item.TotalItem).toFixed(2)}</td>
                        <td  style={{fontSize:"12px", fontWeight:"bold"}}>{parseFloat(item.TotalAmount ).toFixed(2)}</td>
                        <td  style={{fontSize:"12px", fontWeight:"bold"}}>{item.CurrentStatus }</td>
                         <td  style={{fontSize:"12px", fontWeight:"bold"}}>
                              <button className="btn  btn-info" style={{ boxShadow: "none" , margin:"0px 0px", padding:"5px 16px" }} onClick={() => viewOrder(item)}>
                                View
                            </button>

                         </td>
                        </tr>
                      ))}
                  </tbody>
                  </table>
                </div>
                </div>
          </div>
              <Modal show={showTop100Modal} onHide={handleTop100Close} dialogClassName=" custom-modal-width"  style={{ minWidth: '900px' }}>
        <Modal.Body>
          <div>
            <div className="row">
              <div className="col-md-12" style={{textAlign:"center"}}>
               <span style={{fontSize:"18px"}}>{selectedOrder.MemberName}( {selectedOrder.EmpCode})</span><br>
               </br>
               <span style={{fontSize:"11px"}}>{selectedOrder.DesignationName}({selectedOrder.DepartmentName})</span><br>
               </br>
               <span  style={{fontSize:"12px"}}>{selectedOrder.CompanyName}</span>
               <br></br>
           
              </div>
              <div
              className="col-md-12"
              style={{
              display: "flex",
              justifyContent: "space-between",
              fontWeight: "bold",
              textAlign: "left",
              padding:"0px 30px"
              }}
              > 
               <span>
              Invoice No: {selectedOrder.DeliverySlipNo}
              </span>
              <span>
              Transaction Date: {moment(selectedOrder.TransactionDate).format("DD-MM-YYYY")}
              </span>
            
              </div>

            </div>
                <div className="row">
                  <div className="col-md-12">
                  <div style={{maxHeight:"calc(100vh - 210px)", overflow:"auto", width:"97%" , margin:"auto" }}>
                    <table className="table table-hover" style={{ margin: "auto"  , background:"white", borderCollapse:"collapse"} }>
                      <thead style={{position:"sticky", top:"-0.5px"}}>
                        <tr style={{ fontSize: "12px", background: "rgb(60, 141, 188)", color:"white", fontWeight: "bold" }}>
                        <th style={{fontSize:"12px",  fontWeight:"bold"}}>#</th>
                        <th style={{fontSize:"12px",  fontWeight:"bold"}}>Item Description</th>
                        <th style={{fontSize:"12px",  fontWeight:"bold"}}>Unit</th>
                        <th style={{fontSize:"12px",  fontWeight:"bold"}}>Qty</th>
                        <th style={{fontSize:"12px",  fontWeight:"bold"}}>Rate</th>
                        <th style={{fontSize:"12px",  fontWeight:"bold", textAlign:"right"}}>Price</th>
                        </tr>
                      </thead>
                      <tbody style={{marginTop:"4px"}}>
                        {orderDetails.map((item, index) => (
                        <tr key={index} style={{cursor:"pointer"}}>
                        <td  style={{fontSize:"12px"}}>{index + 1}</td>
                        <td  style={{fontSize:"12px"}}>{item.Des}</td>
                        <td  style={{fontSize:"12px" , fontWeight:"bold"}}>{item.unit}</td>
                        <td  style={{fontSize:"12px" , fontWeight:"bold"}}>{item.Qty}</td>
                        <td  style={{fontSize:"12px" , fontWeight:"bold"}}>{(item.Rate)}</td>
                        <td  style={{fontSize:"12px", textAlign:"right" , fontWeight:"bold"}}>{parseFloat(item.Qty*item.Rate).toFixed(2)}</td>
                        </tr>
                        ))}
                      </tbody>
                 <tfoot style={{ position: "sticky", bottom: "-0.5px", margin: "30px" }}>
                  <tr style={{ fontSize: "12px", fontWeight: "bold", background: "rgb(239, 245, 207)" }}>
                    <td colSpan="5" style={{ textAlign: "right", fontSize: "12px", fontWeight: "bold" }}>
                      Total
                    </td>
                    <td style={{ textAlign: "center", fontSize: "12px", fontWeight: "bold" , textAlign:"right" }}>
                      {orderDetails
                        .reduce((total, item) => total + (parseFloat(item.Qty) * parseFloat(item.Rate)), 0)
                        .toFixed(2)}
                    </td>
                  </tr>
                </tfoot>

                      </table>
                </div>
                  </div>
              </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
            <Button variant="danger" onClick={handleTop100Close}> 
                Close
            </Button>
        </Modal.Footer>
      </Modal> 
    </div>
  );
}

export default OrderCollection; 
