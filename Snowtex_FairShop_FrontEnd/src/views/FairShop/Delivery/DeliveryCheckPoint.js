import React, { useState, useEffect, useContext,useRef } from "react";
import Grid from "@material-ui/core/Grid";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";

import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";

import moment from "moment";
import $ from "jquery";
import { date } from "yup";


function DeliveryCheckPoint() {
    const history = useHistory();
    const nodeRef = useRef(null);
    let reqDelay = useRef();
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const customStyles = {
        table: {
          width: '100%',
          borderCollapse: 'collapse',
          border:"1px solid #ccc",
        
        },
        header: {
          style: {
            fontSize: '13px',
            fontWeight: 'bold',
            backgroundColor: '#f0f0f0',
            textAlign: 'left',
            border: '1px solid #ddd',
          },
        },
        invoiceHeader: {
          style: {
            fontSize: '14px',
            fontWeight: 'bold',
            backgroundColor: '#ccc',
            textAlign: 'center',
            border: '1px solid #ddd',
          },
        },
        cell: {
          style: {
            fontSize: '15px',
            border: '1px solid #ddd',
            padding: '5px',
            textAlign: 'left',
            fontWeight:"400"
          },
        },
      };
      

    const globalValue = useContext(GlobalValue);
    const [memberInfo, setMemberInfo] = useState({dataList:[]});
    const [orderSubmitYesNo, setOrderSubmitYesNo] = useState(0);
    const [memberShipScanner, setMemberShipScanner] = useState(""); ////
    const [invoiceScanner, setInvoiceScanner] = useState(""); ////
    const [memberShipNo, setMemberShipNo] = useState("");///

    // const [memberShipNo, setMemberShipNo] = useState("");///

    const [invoiceList, setInvoiceList] = useState([]);
    const [invoiceListbyInvoiceNo, setInvoiceListbyInvoiceNo] = useState([]);
    const  [errorList, setErrorList] = useState("");

    function barcodeAutoFocus(x) {
        document.getElementById(x)?.focus();
      }

   

    useEffect(() => {  
       let left =$(document).scrollLeft();
       let top =$(document).scrollTop(); 
            barcodeAutoFocus('membershipcardno');
        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, []);

    const changeTextFn=(x)=>{
        setInvoiceList([]);
        if(x.length>8 && x.length<12){
            GetFSMDeliveryItem(2,x,'');
        }
    }
  
    const scanningItemAdd = (x,y,z) => {;
       // setMemberShipNo("");
       // setInvoiceList([])
        if(z!='')
        {
            clearTimeout(reqDelay.current);
            reqDelay.current = setTimeout(() => 
            {
                if(z.length>=6)
                { 
                    GetFSMDeliveryItem(x,y,z);
                   // GetFSMDeliveryItem(x,y,z);
                    barcodeAutoFocus('invoicenumber');
                }
            }, 100);
        }
    }

    const scanningInvoiceAdd = (x,y,z) => {;
        if(z!='')
        {
            clearTimeout(reqDelay.current);
            reqDelay.current = setTimeout(() => 
            {
                if(z.length>=6)
                {
                    GetFSMDeliveryItem(x,y,z);
                    // if( memberShipNo==''){
                    //     setInvoiceScanner(""); 
                    //     barcodeAutoFocus('membershipcardno');
                    // }else{
                    //     GetFSMDeliveryItem(x,memberShipNo,z);
                    // }
                }
            },100);
        }
    }

    function GetFSMDeliveryItem(x,y,z,a)  {
        instance.post(`fsm_transaction/GetFSMDeliveryItem?NumberType=${3}&MemberCardNumberOrEmpID=${y}&InvoiceNumber=${z}`).then((res) => {
            if(x===3){
                if(res.data.res.length>0){
            const newInvoice = res.data.res[0];
            const invoiceExists = invoiceListbyInvoiceNo.some(invoice => invoice.id=== newInvoice.id);
            
            if (!invoiceExists) {
                setInvoiceListbyInvoiceNo(prevList => {
                    const updatedList = [...prevList, newInvoice];
                    if (calculateGrandTotal(updatedList) === calculateGrandTotal(invoiceList)) {
                        setTimeout(() => {
                            barcodeAutoFocus('membershipcardno');
                        }, 10); 
                    }
                    return updatedList; 
                });
            }

              console.log(newInvoice.id)
              console.log(invoiceExists)
  
                    setInvoiceScanner(""); 
                    barcodeAutoFocus('invoicenumber');

                    const Exists = invoiceList.some( 
                        (inv) => inv.id === newInvoice.id 
                    );
                    if(!Exists){
                        setErrorList("Invoice Number "+ newInvoice.invoiceNumber + " is not found.")
                    }

                }
                console.log('invoiceListbyInvoiceNo', invoiceListbyInvoiceNo);

          
             


            }else if(x<3){
                 setErrorList("");
                 setInvoiceList([]);
                 setInvoiceListbyInvoiceNo([]);
                 setInvoiceScanner("");
                 setInvoiceList(res.data.res);
                 if(res.data.res.length>0){
                    barcodeAutoFocus('invoicenumber');
                    setMemberShipScanner("");
                 }

         


            
            }
        });
    }

    function resetForm(e) {
        setErrorList("");
        setInvoiceList([]);
        setInvoiceListbyInvoiceNo([]);
        barcodeAutoFocus('membershipcardno');
        setInvoiceScanner("");
        setMemberShipScanner("");
      


    }
    const { register, control, handleSubmit, errors, reset, getValues } = useForm({
        mode: "onTouched"
       
    });

    const calculateTotalAmount = (items) => {
        return items.reduce((total, item) => {
          return total + parseFloat(item.Amount) || 0; 
        }, 0).toFixed(2); 
      };

      const calculateGrandTotal = (invoiceListbyInvoiceNo) => {
        return invoiceListbyInvoiceNo
            .flatMap(invoice => invoice.items || []) 
            .reduce((total, item) => {
                const amount = parseFloat(item.Amount);
                return total + (isNaN(amount) ? 0 : amount);
            }, 0)
            .toFixed(2);
    }; 

    return (
        <div>
            <ToastLoad />
            <div id="accordion">
                <div className="card-body">
                    <div className="row">
                        <div className="form-group col-md-12" style={{ backgroundColor: "#006880", paddingTop: "5px", paddingBottom: "5px" }}> 
                            <div className="row">
                                <div className="col-md-4">
                        <div style={{padding:"8px", color:"white", fontWeight:"bold", minHeight:"110px"}}>
                          
                          {invoiceList.length > 0 && invoiceList[0].items.length > 0 ? (
                          <div>
                          <p>Name: {invoiceList[0].items[0].EmployeeName}</p>
                          <p>EmployeeID: {invoiceList[0].items[0].EmployeeID}</p>
                          <p>Mobile Number: {invoiceList[0].items[0].MobileNo}</p>
                          </div>
                          ) : (
                          <p>No invoice data available</p>
                          )}   
                      </div> 
                                </div>
                                <div className="col-md-4">

                                {invoiceList.length > 0 && invoiceList[0].items.length > 0 ? (
                          <div>
                           <img  src={`data:image/jpeg;base64,${invoiceList[0].items[0].UserImage}`}  alt="Base64 Example"  style={{ width: '110px', height: '110px' }} 
      />
                          </div>
                          ) : (
                          <p></p>
                          )} 
                                </div>
                                </div> 

                                            
                                              
                        </div> 
{/* 
                        <div className="col-md-12">
                            <div style={{display:"flex", alignItems:"left", justifyContent:"flex-start"}}>

                            </div>

                        </div> */}


                        <div className="form-group col-md-4" style={{border:"1px solid #ccc", minHeight:"450px"}}>
                          <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px", paddingBottom: "2px" }}>
                            <div className="form-group col-md-12">
                            {/* <div className="row form-group">
                                    <label className="col-md-4 control-label required" style={{color:"white"}}>Member Ship ID : </label>
                                    <div className="col-md-8">
                                        { memberShipScanner!=""?(<input type="text" style={inputStyle} 
                                        value={memberShipNo} readOnly />)
                                        :(<input type="text" style={inputStyle} 
                                                onChange={(e) => { 
                                                                    setMemberShipNo(e.target.value);
                                                                    changeTextFn(e.target.value);
                                                                    
                                                                }}
                                                value={memberShipNo} />)
                                        }                                            
                                    </div>
                                </div> */}
                                <div className="row form-group" title="If you want scaning member ship card">
                                    <label className="col-md-4 control-label"
                                            style={{background: "#2eb85c",
                                                paddingTop:"5px",
                                                marginBottom:"0px",
                                                fontWeight: "bold",
                                                fontSize: "15px",
                                                color:"white"}}
                                    >Invoice Scan</label>
                                    <div className="col-md-8">
                                        <input type="text" 
                                                id="membershipcardno"
                                                style={inputStyle} 
                                                onChange={(e) => { 
                                                    setMemberShipScanner(e.target.value);
                                                    scanningItemAdd(1,'',e.target.value);
                                                }}
                                                autocomplete="off" 
                                                value={memberShipScanner} />
                                    </div>
                                </div>
                            
                            </div>
                            
                          </div>
                          <div className="row">
                          <div className="col-md-12" style={{ padding:"10px 8px 0px 8px" }}>
                           <table style={customStyles.table}>
                         
                            <tbody>
                            {invoiceList.map((invoice, index) => (
                                <React.Fragment key={index}>
                                <tr>
                                    <td colSpan={5} style={customStyles.invoiceHeader.style}>
                                    {invoice.invoiceNumber} || {invoice.transactionDate}
                                    </td>
                                </tr>
                                <tr>
                                    <th style={customStyles.header.style}>#</th>
                                    <th style={customStyles.header.style}>Item Description</th>
                                    <th style={customStyles.header.style}> Qty</th>
                                    <th style={customStyles.header.style}>Rate</th>
                                    <th style={customStyles.header.style}>Total Amount</th>
                                </tr>
                                {invoice.items.map((item, itemIndex) => (
                                    <tr key={itemIndex}>
                                    <td style={customStyles.cell.style}>{itemIndex + 1}</td>
                                    <td style={customStyles.cell.style}>{item.ItemDescription}</td>
                                    <td style={customStyles.cell.style}>{item.DistributedQty}</td>
                                    <td style={customStyles.cell.style}>{item.Rate}</td>
                                    <td style={{textAlign:"center",fontSize:"15px"  ,border: '1px solid #ddd',  fontWeight:"bold"}}>{parseFloat(item.Amount).toFixed(2)}</td>
                                    </tr>
                                ))}
                                    <tr>
                                    <td colSpan={4} style={{ fontWeight: "bold", textAlign: "right" , fontSize:"13px" , textAlign:"center" ,  border: '1px solid #ddd'}}>Total</td>
                                    <td style={{ fontWeight: "bold", textAlign: "right" , fontSize:"13px" , textAlign:"center" ,  border: '1px solid #ddd'}}>
                                    {calculateTotalAmount(invoice.items)}
                                    </td>
                                    </tr>
                                </React.Fragment>
                            ))}
                            {invoiceList.length >0?(
                                    <tr style={{background:"rgb(0, 104, 128)", color:"white"}}>
                                    <td colSpan={4} style={{ fontWeight: "bold", textAlign: "right", fontSize: "13px", textAlign: "center" }}>
                                        Grand Total
                                    </td>
                                    <td style={{ fontWeight: "bold", textAlign: "right", fontSize: "13px", textAlign: "center" }}>
                                        {calculateGrandTotal(invoiceList)}
                                    </td>
                                    </tr>
                            ):(<></>)}
                       
                            </tbody>
                        </table>
                    </div>
                         </div>
                        </div>


                        <div className="col-md-1">

                        </div>

                        <div className="form-group col-md-4" style={{border:"1px solid #ccc", minHeight:"450px"}}>
                          <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px", paddingBottom: "2px" }}>
                            <div className="form-group col-md-12">
                       
                                <div className="row form-group" title="If you want scaning member ship card" style={{paddingTop:"0px"}}>
                                    <label className="col-md-4 control-label"
                                            style={{background: "#2eb85c",
                                                paddingTop:"5px",
                                                marginBottom:"0px",
                                                fontWeight: "bold",
                                                fontSize: "13px",
                                                color:"white"}}
                                    > Packet Sticker 
                                    </label>
                                    <div className="col-md-8">
                                        <input type="text" 
                                                id="invoicenumber"
                                                disabled={invoiceList.length===0}
                                                style={inputStyle} 
                                                onChange={(e) => { 
                                                    setInvoiceScanner(e.target.value);
                                                    scanningInvoiceAdd(3,'',e.target.value);
                                                }}
                                                autocomplete="off" 
                                                value={invoiceScanner} />
                                    </div>
                                </div>
                              
                            </div>
                          </div>
                          
                          <div className="row">

                            <div className="col-md-12" style={{ padding:"10px 8px 0px 8px" }}>
                            <table style={{width: '100%',borderCollapse: 'collapse', border:"1px solid #ccc" ,
                               
                            }}  >

                            <tbody> 
                            {invoiceListbyInvoiceNo.map((invoice, index) => (
                            <React.Fragment key={index}>
                                {/* Check if invoice is defined and has invoiceNumber */}
                                {invoice && invoice.invoiceNumber ? (
                                <>
                                    {(() => {
                                    const invoiceExists = invoiceList.some(
                                        (inv) => inv.invoiceNumber === invoice.invoiceNumber
                                    );

                                    const rowStyle = invoiceExists
                                        ? {}
                                        : {  color: "red" };

                                    return (
                                        <>
                                        <tr  style={rowStyle}>
                                            <td colSpan={5} style={customStyles.invoiceHeader.style}>
                                            {invoice.invoiceNumber} || {invoice.transactionDate }
                                            </td>
                                        </tr>
                                        <tr  style={rowStyle}>
                                            <th style={customStyles.header.style}>#</th>
                                            <th style={customStyles.header.style}>Item Description</th>
                                            <th style={customStyles.header.style}>Qty</th>
                                            <th style={customStyles.header.style}>Rate</th>
                                            <th style={customStyles.header.style}>Total Amount</th>
                                        </tr>
                                        {invoice.items && invoice.items.length > 0 ? (
                                            invoice.items.map((item, itemIndex) => (
                                            <tr key={itemIndex} style={rowStyle}>
                                                <td style={customStyles.cell.style}>{itemIndex + 1}</td>
                                                <td style={customStyles.cell.style}>
                                                {item.ItemDescription}
                                                </td>
                                                <td style={customStyles.cell.style}>{item.DistributedQty}</td>
                                                <td style={customStyles.cell.style}>{item.Rate}</td>
                                                <td
                                                style={{
                                                    textAlign: "center",
                                                    fontSize: "15px",
                                                    border: "1px solid #ddd",
                                                    fontWeight:"bold"
                                                }}
                                                >
                                                {parseFloat(item.Amount).toFixed(2)}
                                                </td>
                                            </tr>
                                            ))
                                        ) : (
                                            <tr style={rowStyle}>
                                            <td colSpan={5} style={{ textAlign: "center" }}>
                                                No items available
                                            </td>
                                            </tr>
                                        )}
                                        <tr style={rowStyle}>
                                            <td
                                            colSpan={4}
                                            style={{
                                                fontWeight: "bold",
                                                textAlign: "right",
                                                fontSize: "13px",
                                                border: "1px solid #ddd",
                                            }}
                                            >
                                            Total
                                            </td>
                                            <td
                                            style={{
                                                fontWeight: "bold",
                                                textAlign: "center",
                                                fontSize: "13px",
                                                border: "1px solid #ddd",
                                            }}
                                            >
                                            {calculateTotalAmount(invoice.items)}
                                            </td>
                                        </tr>
                                        </>
                                    );
                                    })()}
                                </>
                                ) : (
                                <tr>
                                    <td colSpan={5} style={{ textAlign: "center" }}>
                                    Invalid invoice data
                                    </td>
                                </tr>
                                )}
                            </React.Fragment>
                            ))}

                            {invoiceListbyInvoiceNo.length > 0 ? (
                            <tr style={{ background: "rgb(0, 104, 128)", color: "white" }}>
                                <td
                                colSpan={4}
                                style={{
                                    fontWeight: "bold",
                                    textAlign: "right",
                                    fontSize: "13px",
                                    border: "1px solid #ddd",
                                }}
                                >
                                Grand Total
                                </td>
                                <td
                                style={{
                                    fontWeight: "bold",
                                    textAlign: "right",
                                    fontSize: "13px",
                                    border: "1px solid #ddd",
                                }}
                                >
                                {calculateGrandTotal(invoiceListbyInvoiceNo)}
                                </td>
                            </tr>
                            ) : (
                            <></>
                            )}
                            </tbody>
                            </table>
                            </div>
                        </div>
                        </div>
                    

                    </div>
                    <div>
                        <div className="row">
                            <div className="col-md-1">
                            <button
                                type="reset"
                                onClick={resetForm}
                                className="btn btn-danger"
                                data-toggle="tooltip"
                                data-placement="Reset"
                                title="Reset">
                                <i className="fa fa-repeat"> </i> Clear
                            </button>
                            </div>
                            {(errorList || calculateGrandTotal(invoiceListbyInvoiceNo) !== calculateGrandTotal(invoiceList)) ? (
                                <div className="col-md-8" style={{ textAlign: "center", fontWeight: "bold", width: "50%", color: "white", padding: "8px", fontSize: "20px", background: "red" }}>
                                    <div>
                                        {errorList && <p>{errorList}</p>}
                                        {calculateGrandTotal(invoiceListbyInvoiceNo) !== calculateGrandTotal(invoiceList) && (
                                            <p>
                                                Grand Total Mismatch: {calculateGrandTotal(invoiceListbyInvoiceNo)} vs. {calculateGrandTotal(invoiceList)}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ) : (invoiceList.length > 0 && (
                                <div className="col-md-8" style={{ textAlign: "center", fontWeight: "bold", width: "50%", color: "white", padding: "8px", fontSize: "20px", background: "green" }}>
                                    <p>All matching Items</p>
                                </div>
                            ))}


                        </div>

                 
                    </div>
                </div>
            </div>
            </div >
    )
}

export default DeliveryCheckPoint;