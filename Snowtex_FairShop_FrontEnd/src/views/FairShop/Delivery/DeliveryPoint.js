import React, { useState, useEffect, useContext,useRef } from "react";
import Grid from "@material-ui/core/Grid";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { confirmAlert } from "react-confirm-alert";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import * as Yup from "yup";
import Select from "react-select";

import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import moment from "moment";
import $ from "jquery";

import { Modal, Button } from 'react-bootstrap';



function TransactionList() {
    const history = useHistory();
    const nodeRef = useRef(null);
    let reqDelay = useRef();
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const customStyles = { headCells: { style: {fontSize: "10px",fontWeight: "300",textTransform: "uppercase",backgroundColor: "#3c8dbc",color: "#FFF",} }};

    const globalValue = useContext(GlobalValue);


    const [memberInfo, setMemberInfo] = useState([]);
    const [orderSubmitYesNo, setOrderSubmitYesNo] = useState(0);
    const [transDate, setTransDate] = useState(moment(new Date()).format('YYYY-MM-DD'));
    const [memberShipScanner, setMemberShipScanner] = useState("");
    const [memberShipNo, setMemberShipNo] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState([]);
    const [selectedInvoice, setSelectedInvoice] = useState({});
    
    //const [cardTypeNo, setCardTypeNo] = useState(0);
   // const [salesItemList, setSalesItemList] = useState([]);

    function barcodeAutoFocus(x) {
        document.getElementById(x)?.focus();
      }

    
      //const [paidAmount, setPaidAmount] = useState(0);
      //const [changeAmount, setChangeAmount] = useState(0);



  const [invoiceData, setInvoiceData] = useState([]);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [page, setPage] = useState(1);
  const countPerPage = 10;

    useEffect(() => {  
       let left =$(document).scrollLeft();
       let top =$(document).scrollTop(); 
            barcodeAutoFocus('membershipcardno');
            loadInvoiceOptions();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, [page]);

    const loadInvoiceOptions = async()=>{
        var data = {
            skip: (page - 1) * countPerPage + 1,
            take: page * countPerPage,
          };
         // debugger
          await instance
            .post("fsm_transaction/getdeductioninvoicenumberinformation/?fromdate="+fromDate+"&todate="+toDate+"&invoiceno="+invoiceNumber
                        +"&transactionType=2&requisitionType=0", data)
            .then((res) => { 
                //debugger;
                setInvoiceData(res.data.res);
             })
            .catch((err) => { 
                    setInvoiceData({});
                 });
    };

    



    const changeTextFn=(x)=>{
        if(x.length>8 && x.length<12){
            loadMemberShipFn(x,0);
        }
        else
            setMemberInfo([]);
    }

    function loadMemberShipFn(x,y)
    {
        reset();
        instance.post(`fsm_transaction/getdeliverypoint/${transDate}/${x}/0/${y}`).then((res) => {
           // debugger;   
            setMemberInfo(res.data.res);
            //setSalesItemList(res.data.res.dataList)     
            setMemberShipScanner("");
            if(res.data.res.id>0)
                setMemberShipNo(res.data.res[0].membershipno);
        });
    }

    const columns = [
        {
          title: "SL",
          field: "id",
          filtering: false,
          width: "5%",
          render: (rowData) =>  '# '+ (rowData.tableData.id + 1),
        },
        {
          title: "Invoice No",
          field: "invoicenumber",
          width: "15%",
          filtering: true,
        },
        {
          title: "Transaction Date",
          field: "transactiondate", 
          //width: "20%",
          filtering: true,
          render: rowData => formatDate(rowData.transactiondate)
        },
        {
          title: "Mobile Number",
          field: "mobilenumber",
          filtering: true,
        },
        {
          title: "Confirm Date",
          field: "confirmdate",
          //width: "20%",
          filtering: true,
          render: rowData => formatDate(rowData.confirmdate)
        },
        {
          title: "Total Amount",
          field: "totalamount",
          filtering: true,
        },
        {
          title: "Action",
          width: "20%",
          render: (rowData) => (
            <div className="pull-left">
              <ul className="list-inline m-0">
              <li className="list-inline-item">
              <button
                className="btn btn-info btn-sm rounded-0"
                onClick={() => viewDetails(rowData)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Edit"
                style={{ fontSize: "10px", height: "30px", margin:"0px" , padding:"5px 25px 5px 25px"}}
              >
                View
                {/* <i className="fa fa-edit"></i> */}
              </button>
            </li>
                <li className="list-inline-item">
                  <button
                    className="btn btn-success btn-sm rounded-0"
                    type="button"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Edit"
                    style={{ fontSize: "10px", height: "30px", margin:"0px" , padding:"5px 12px"}}
                    onClick={() => invoiceCreateFn(rowData)} 
                  >
                    <i className="fa fa-floppy-o"></i> Done
                  </button>
                </li>
              </ul>
            </div>
          ),
        },
      ];
      

  
  const columnInvs = [
    {
      name: "SL",
      width:"50px",
      cell: (row, index) => index + 1,
      right:true
    },

    {
      name: "Invoice No",
      selector: "invoicenumber",
      style:{backgroundColor:"#64c785",color:"#fff",fontWeight:"bold"},
      center:true,
      width:"130px",
      sortable: true,
    },
    {
      name: "Member ID",
      selector: "membershipno",
      center:true,
      width:"120px",
      sortable: true,
    }
    ,
    {
      name: "Employee ID",
      selector: "empcode",
      center:true,
      width:"120px",
      sortable: true,
    },
    {
      name: "Member Name",
      selector: "membername",
      center:true,
      width:"200px",
      sortable: true,
    },
    {
      name: "Mobile No.",
      selector: "mobilenumber",
      center:true,
      width:"120px",
      sortable: true,
    },
    {
      name: "Member From",
      selector: "address",
      center:true,
      width:"150px",
      sortable: true,
    },
   {
    name: "Payment By",
    selector: "paymentmode",
    center:true,
    width:"150px",
    sortable: true,
   },
   {
    name: "Total Amount",
    selector: "totalamount",
    right:true,
    width:"120px",
    sortable: true
   },
   {
    name: "Paid Amount",
    selector: "paidamount",
    right:true,
    width:"120px",
    sortable: true,
   },
   {
    name: "Due Amount",
    selector: "dueamount",
    right:true,
    width:"120px",
    sortable: true,
   },
   {
    name: "Transaction Date",
    selector:row => (moment(row.transactiondate).format("DD-MM-yyyy")),
    center:true,
    sortable: true,
   },
];    

    function resetForm(e) {
        setMemberInfo([]);  
        setMemberShipNo("");  
        setMemberShipScanner("");

        setOrderSubmitYesNo(0);
        barcodeAutoFocus('membershipcardno');
        reset();
 
    }

    const schema = Yup.object().shape({
        itemid: Yup.string(),//.required('Item Name is required'),
        barcode: Yup.string(),//.required('Please Scanning Item'),
        quantity:Yup.string()
    });

    
    const { register, control, handleSubmit, errors, reset, getValues } = useForm({
        mode: "onTouched",
        resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    });

   
    
    const scanningItemAdd = (x,y) => {;
        if(x!='')
        {
            clearTimeout(reqDelay.current);
            reqDelay.current = setTimeout(() => 
            {
                if(x.length==10)
                {
                    loadMemberShipFn(x,1);
                    barcodeAutoFocus('membershipcardno');
                }
            }, 100);
        }
    }

    const invoiceCreateFn = async (x) => {
        if(orderSubmitYesNo==0)
        {
            if(x.id>0)
            {
                x.paymentmode=0;
                x.adminyesno=0;
                x.totalamount=(x.totalamount+x.processingcost);
                x.memberid=x.membershipid
                setOrderSubmitYesNo(1);
                var fData={ ...x, ...globalValue };
               //console.log('fData',fData);

                //debugger;
                    await instance.post('fsm_transaction/postdeliverydone', fData).then((res) => {
                        setOrderSubmitYesNo(0);
                        if(res.data.res.id===1 || res.data.res.id===2)
                        {
                            loadInvoiceOptions();
                            setMemberInfo(memberInfo.filter(y=>y.id !=x.id));
                            //loadMemberShipFn(x.membershipno,0);
                            toast.success(res.data.res.result);
                            setShowModal(false);
                        }
                        else
                            toast.warning(res.data.res.result);
                    });
            }
            else
                toast.warning('Please, checking your membershipid !!'); // or mobile number
        }
        else
            toast.warning('Already submit your order, Please wait !!');
    };



    function formatDate(dateString) {
        const date = new Date(dateString);
      
        const day = date.getDate();
        const month = date.toLocaleString('default', { month: 'long' });
        const year = date.getFullYear();
      
        return `${day} ${month}, ${year}`;
      }

      const viewDetails = (row) => {
        setSelectedItem(row.dataList);
        setSelectedInvoice(row);
        setShowModal(true);
      };

      const handleClose = () => {
        setShowModal(false);
        setSelectedItem([]);
        setSelectedInvoice({});
      };
      const handleDone =() => {
        //console.log(selectedInvoice); 
        invoiceCreateFn(selectedInvoice);
     
      };
      
    return (
        <div>
            <ToastLoad />
            <div id="accordion">
                <div className="card-body">
                    <div className="row">
                        <div className="form-group col-md-12" style={{ backgroundColor: "#006880", paddingTop: "10px", paddingBottom: "2px" }}>                           
                                                
                        </div> 
                        <div className="form-group col-md-4">
                            <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px", paddingBottom: "2px" }}>
                                <div className="form-group col-md-12">
                                    <div className="row form-group" style={{display:"none"}}>
                                        <label className="col-md-4 control-label required" style={{color:"white"}}>Transaction Date : </label>
                                        <div className="col-md-8">
                                            <input type="date" style={inputStyle} name="transdate" id="transdate" value={transDate}
                                                       onChange={(e) => { setTransDate(e.target.value);}} />                                     
                                        </div>
                                    </div>
                                    <div className="row form-group" title="If you want scaning member ship card">
                                        <label className="col-md-4 control-label"
                                               style={{background: "#2eb85c",
                                                    paddingTop:"5px",
                                                    marginBottom:"0px",
                                                    fontWeight: "bold",
                                                    fontSize: "13px",
                                                    color:"white"}}
                                        >Member Scanner</label>
                                        <div className="col-md-8">
                                            <input type="text" 
                                                   id="membershipcardno"
                                                   style={inputStyle} onChange={(e) => { 
                                                        setMemberShipScanner(e.target.value);
                                                        scanningItemAdd(e.target.value,2);
                                                    }}
                                                   autocomplete="off" 
                                                   value={memberShipScanner} />
                                        </div>
                                    </div>
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required" style={{color:"white"}}>Member Ship ID : </label>
                                        <div className="col-md-8">
                                            { memberShipScanner!=""?(<input type="text" style={inputStyle} value={memberShipNo} readOnly />)
                                            :(<input type="text" style={inputStyle} 
                                                    onChange={(e) => { 
                                                                        setMemberShipNo(e.target.value);
                                                                        changeTextFn(e.target.value);
                                                                    }}
                                                    value={memberShipNo} />)
                                            }                                            
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px", paddingBottom: "2px" }}>
                                        <div className="form-group col-md-12">
                                            {/* <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Invoice Number : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{memberInfo.invoicenumber} </label>
                                            </div> */}
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Member ID : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{memberInfo[0]?.membershipno} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Employee ID : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{memberInfo[0]?.empcode} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Member Name : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{memberInfo[0]?.membername} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Mobile Number : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{memberInfo[0]?.mobilenumber}</label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Member Address : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{memberInfo[0]?.address}</label>  
                                            </div>
                                            {/* <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Transaction Date : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{moment(memberInfo.transactiondate).format("DD-MM-yyyy")} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Delivery Date : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{memberInfo.deliverydate? (moment(memberInfo.deliverydate).format("DD-MM-yyyy")):''} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Confirm Date : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{memberInfo.confirmdate? (moment(memberInfo.confirmdate).format("DD-MM-yyyy")):''} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Payment Mode : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{memberInfo.paymentmode} </label>
                                            </div> */}
                                        </div>
                            </div>
                           {memberInfo.length>0?(
                            <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px", paddingBottom: "2px" }}>
                                <div className="form-group col-md-12">
                                    <div className="row form-group">
                                        <div className="col-md-12">
                                            <ul className="list-inline m-0">
                                                <li className="list-inline-item pull-left">
                                                    <button type="reset" onClick={resetForm} className="btn btn-danger" data-toggle="tooltip" data-placement="Reset" title="Reset" ><i className="fa fa-repeat"> </i> Clear</button>
                                                </li>
                                                {/* <li className="list-inline-item pull-right">
                                                    <button type="submit" className="btn btn-success" data-toggle="tooltip" data-placement="top" title="Save" onClick={invoiceCreateFn}><i className="fa fa-floppy-o"></i> Delivery Done</button>
                                                </li> */}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>):''}
                        </div>

                        <div className="form-group col-md-8">
                                    <div className="form-group col-md-12" style={{ backgroundColor: "rgb(0 232 196)", color: "White", minHeight:"280px", paddingBottom:"8px" }}>
                                        <div className="tab-content">
                                            <div className="tab-pane fade show active" id="home" style={{ marginTop: "0px" }}>
                                                <h2 className="text-center" style={{padding:"10px 10px 10px 15px"}}>Requisition List</h2>
                                                <Grid container spacing={1}>
                                                <Grid item xs={12}>
                                                    {memberInfo ? (
                                                                        <MaterialTable
                                                                            icons={tableIcons}
                                                                            title=""
                                                                            nodeRef={nodeRef}
                                                                            columns={columns}
                                                                            data={memberInfo}
                                                                            style={{
                                                                            // whiteSpace: "pre",
                                                                            textAlign:"right",
                                                                            overflowY: "auto",
                                                                            textOverflow: "ellipsis",
                                                                            }}
                                                                            options={{
                                                                            toolbar: false,
                                                                            filtering: false,
                                                                            selection: false,

                                                                            paging: false,

                                                                            

                                                                            headerStyle: {
                                                                                position: "sticky",
                                                                                top: "0",
                                                                                backgroundColor: "#3c8dbc",
                                                                                fontSize: "11px",
                                                                                textTransform: "uppercase",
                                                                            },
                                                                            rowStyle: {
                                                                                transition: "all 300000ms ease 0s",
                                                                                backgroundColor: "white",
                                                                                color: "black",
                                                                                opacity: "6.2 !important",
                                                                            },

                                                                            width: "600px",
                                                                            maxBodyHeight: "600px",
                                                                            overflowY: "inherit",
                                                                            overflowX: "inherit",
                                                                            actionsColumnIndex: -1,
                                                                            addRowPosition: "first",
                                                                            }}
                                                                        />
                                                                        
                                                                        ) : (
                                                                        <LoaderBar />
                                                                        )}
                                                    </Grid>   
                                                    </Grid>
                                            </div>
                                        </div>
                                        
                                        {/* <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", padding: "15px 15px 10px" }}>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Grand Total : <label style={{width:'150px'}}>{memberInfo.totalamount}</label></div>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Total Processing Cost : <label style={{width:'150px'}}>{memberInfo.processingcost}</label></div>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Discount Amount : <label style={{width:'150px'}}>{memberInfo.discountamount}</label></div>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Paid Amount : <label style={{width:'150px'}}>{memberInfo.paidamount}</label></div>
                                        </div>
                                        <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", padding: "15px 15px 10px" }}>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Payable Amount : <label style={{width:'150px'}}>{memberInfo.processingcost>=0?memberInfo.dueamount+memberInfo.processingcost:0}</label></div>
                                        </div> */}
                                        {/* <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", padding: "15px 15px 10px" }}>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Receiving Amount :
                                            <input type='number' style={{marginLeft:'5px',width:'150px',color:"black",textAlign:"right"}}
                                                    value={paidAmount} onChange={e => { 
                                                        setPaidAmount(e.target.value);
                                                        setChangeAmount(e.target.value==0?0:memberInfo.dueamount-e.target.value);
                                                    }} /></div>                                            
                                        </div>
                                        <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", padding: "15px 15px 10px" }}>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>{changeAmount>0?'Due':'Change'} Amount : <label style={{width:'150px'}}>{ Math.abs(changeAmount)}</label></div>
                                        </div> */}
                                    </div>
                        </div>
                    </div>
                </div>
                
                <div className="card-body">
                        <div className="row">         
                            <div className="form-group col-md-12" style={{ backgroundColor: "#006880", paddingTop: "10px", paddingBottom: "2px" }}>                           
                                <div className="row form-group " >
                                    <div className="from-gorup col-md-1"></div>
                                    <div className="form-group col-md-3">
                                        <div className="row">
                                            <div className="col-lg-5 text-right">
                                                <label className="control-label" style={{paddingTop: "5px",color:"white"}}>From Date: </label>
                                            </div>
                                            <div className="col-lg-7">
                                                <input type="date" style={inputStyle} name="fromdate" id="fromdate" value={fromDate}
                                                       onChange={(e) => { setFromDate(e.target.value);}} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group col-md-3">
                                        <div className="row">
                                            <div className="col-lg-5 text-right">
                                                <label className="control-label" style={{paddingTop: "5px",color:"white"}}>To Date: </label>
                                            </div>
                                            <div className="col-lg-7">
                                                <input type="date" style={inputStyle} name="todate" id="todate" value={toDate}
                                                    onChange={(e) => { setToDate(e.target.value); }} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group col-md-3">
                                        <div className="row">
                                            <div className="col-lg-5 text-right">
                                                <label className="control-label" style={{paddingTop: "5px",color:"white"}}>Invoice No: </label>
                                            </div>
                                            <div className="col-lg-7">
                                                <input type="text" style={{height: "30px"}} onChange={(e) => { setInvoiceNumber(e.target.value);}} value={invoiceNumber} />
                                            </div>
                                        </div>
                                    </div>                                             
                                    <div className="col-md-2" style={{padding:"0px"}}>
                                        <button type="submit"
                                            style={{marginTop:"-2px", }}
                                            onClick={ (e)=>{ loadInvoiceOptions(); }}
                                            class="btn btn-primary"
                                            title="Search">
                                            <i class="fa fa-search"></i>Search
                                        </button>
                                        <div className="pull-right">
                                            <ul className="list-inline m-0">
                                                <li className="list-inline-item" style={{padding:"0px" }} >
                                                </li>
                                            </ul>
                                        </div>
                                    </div>  
                                    <Grid container spacing={1}>
                                    <Grid item xs={12}>
                                    {invoiceData?.items ? (
                                        <DataTable
                                        style={{ overflow: "scroll" }}
                                        title="Invoice Number List"
                                        columns={columnInvs}
                                        data={invoiceData.items}
                                        highlightOnHover
                                        pagination
                                        paginationServer
                                        paginationTotalRows={invoiceData.totalCount}
                                        paginationPerPage={countPerPage}
                                        touchScrollEnabled={true}
                                        paginationComponentOptions={{
                                            noRowsPerPage: true,
                                        }}
                                        onChangePage={(page) => setPage(page)}
                                        customStyles={customStyles}
                                        noHeader={true}
                                        />
                                    ) : (''/* <LoaderBar />*/)}
                                    <br />
                                    </Grid>
                                </Grid>                          
                                </div>
                            </div>
                        </div>
                </div>
            </div>

     <Modal show={showModal} onHide={handleClose} dialogClassName="modal-lg">
        <Modal.Header closeButton>
          <Modal.Title>Product List</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedItem.length > 0 ? (
            <table  border="1" style={{width:"100%"}} cellPadding={5} >
              <thead>
                <tr style={{background:"#ccc", color:"black", fontSize:"14px" , fontWeight:"bold"}}>
                  <th  style={{ fontSize:"13px" , fontWeight:"bold"}}>Sl</th>
                  <th  style={{ fontSize:"13px" , fontWeight:"bold"}}>Item Description</th>
                  <th  style={{ fontSize:"13px" , fontWeight:"bold"}}>Weight</th>
                  <th  style={{ fontSize:"13px" , fontWeight:"bold"}}>Quantity</th>
                  <th  style={{ fontSize:"13px" , fontWeight:"bold"}}>Rate</th>
                  <th  style={{ fontSize:"13px" , fontWeight:"bold"}}>Amount</th>
                </tr>
              </thead>
              <tbody>
              {selectedItem.map((item, index) => (
                  <tr key={item.itemid}>
                    <td  style={{ fontSize:"13px" , fontWeight:"500"}}>#{index + 1}</td> 
                    <td style={{ fontSize:"13px", fontWeight:"500" }}>{item.itemdescription}</td>
                    <td style={{ fontSize:"13px" , textAlign:"center" }}>{item.weightremarks}</td>
                    <td style={{ fontSize:"13px"  , textAlign:"center"}}>{item.quantity}</td>
                    <td style={{ fontSize:"13px"  , textAlign:"center"}}>{item.salerate}</td>
                    <td style={{ fontSize:"13px" , textAlign:"center"}}>{item.amount}</td>
                  </tr>
                ))}
                 <tr>
                  <td colSpan="5" style={{ textAlign: 'right',  fontSize:"13px" }}><strong>Grand Total</strong></td>
                  <td  style={{ fontSize:"13px" , fontWeight:"bold" , textAlign:"center"}}><strong>{selectedItem.reduce((total, item) => total + item.amount, 0)}</strong></td>
                </tr>
              </tbody>
            </table>
          ) : (
            <p>No items available.</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
            <Button variant="primary" onClick={handleDone}> 
                Done
            </Button>
        </Modal.Footer>
      </Modal>



        </div>
    )
}

export default TransactionList;