import React, { useContext, useEffect, useState,useRef } from 'react';
import { useForm,Controller } from 'react-hook-form';
import {CInputGroup,CInputGroupText,CInput, CSelect}  from '@coreui/react';
import  Select from "react-select";
import moment from "moment";
import { useHistory } from 'react-router';
import { toast } from 'react-toastify';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import LoaderBar from 'src/reusable/LoaderBar';
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import DataTable from "react-data-table-component";
import { confirmAlert } from "react-confirm-alert";
import $ from "jquery";


function SalesReturnList() {
    const history = useHistory();
    const nodeRef = useRef(null);
    //const labelStyle = { marginTop:"7%" };
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const numberStyle = { width:'100%',height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem",padding:"5px",textAlign:"right" };
    const customStyles = { headCells: { style: {
        // fontSize: "10px",
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
  };
    const globalValue = useContext(GlobalValue);
    
    const [invNumber, setInvNumber] = useState('');  
    const [rtnInvsData, setRtnInvsData] = useState(null);    
    const [salesItemList, setSalesItemList] = useState([]);
    const [grandTotal, setGrandTotal] = useState(0);

    const [invoiceData, setInvoiceData] = useState([]);
    const [transactionDate, setTransactionDate] = useState(moment(new Date()).format('YYYY-MM-DD'));
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [invoiceNumber, setInvoiceNumber] = useState('');
    const [page, setPage] = useState(1);
    const countPerPage = 25;

    
 const [storeData,setStoreData]=useState([]);
 const [selectedStore, setSelectedStore] = useState({ value: 0, label: ""});

 const { register, control, handleSubmit, errors, reset } = useForm({
    mode: 'onTouched',
    //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false })
});


    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 

            loadInvoiceOptions();
            loadStoreOptions();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, [page]);

    const searchLoadOptions= () => {
        debugger
        if( selectedStore.value>0 && invNumber!='' && transactionDate!='')
        {
            instance.post(`fsm_transaction/getbyinvoicenumber/${selectedStore.value}/${invNumber}/${transactionDate}/2`)
            .then((res) => {
                             setRtnInvsData(res.data.res);
                             setSalesItemList(res.data.res.dataList);
                             setGrandTotal(res.data.res.totalamount);
                             if(res.data.res.id==0)
                                toast.warning('Invalid invoice number!!');
                });
        }
        else
            toast.warning('Please check your required fields!!');
    };

    const loadStoreOptions = () => {
        //debugger
         instance
          .post(`common/getfsmcommonselectbyhierarchy/Store/-1/0/0/`)
          .then((res) => {
            setStoreData(res.data.res);
           // console.log(res.data.res);
          });
      };

    const handleView = async (row) => {
        const result = await instance.post(`fsm_transaction/getbyid/${row.id}`);
        
        setRtnInvsData(result.data.res);
        setSalesItemList(result.data.res.dataList);
        setGrandTotal(result.data.res.totalamount);
    } 

    const loadInvoiceOptions = async()=>{
        var data = {
            skip: (page - 1) * countPerPage + 1,
            take: page * countPerPage,
          };
         // debugger
          await instance
            .post("fsm_transaction/getInvoicenumberinformation/?fromdate="+fromDate+"&todate="+toDate
                +"&invoiceno="+invoiceNumber+"&completed=1&transactionType=3&storeid="
                + (selectedStore.value>0?selectedStore.value:-1), data)
            .then((res) => { 
                //debugger;
                setInvoiceData(res.data.res);
             })
            .catch((err) => { setInvoiceData({}); });
    };

    const columns = [
        {
          title: "SL",
          field: "id",
          filtering: false,
          render: (rowData) =>
            rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
            align:'center'
        },
    
        {
          title: "Item Description",
          field: "itemdescription",
          filtering: true,
          align:'left',
          width:"45%"
        },
        {
         title: "Unit Price",
          field: "salerate",
          filtering: true,
          align:'center'
        },
        {
            title: "Quantity",
             field: "quantity",
             filtering: true,
             render: (props) => {
              return rtnInvsData?.returnyesno===0 && rtnInvsData?.transactiontype!=3?(
                <input
                  type="text"
                  style={numberStyle}
                  //style={{textAlign:"right"}}
                  center={true}
                  id="quantity"
                  defaultValue={props.quantity}
                  key={props.id}
                  min="0"
                  onChange={(e) => { UpdateItemQuantityFn(e.target.value,props.itemid); }}
                />
              ):props.quantity;
            },
            align:'right'
           },
       {
        title: "Package Weight",
         field: "weightremarks",
         filtering: true,
         align:'left'
       },
       {
        title: "Discount",
         field: "discountamount",
         align:'right',
         filtering: true,
       },
       {
        title: "Amount",
         field: "amount",
         filtering: true,
         align:'right'
       },
       {
        title: "Action",
        filtering: false,
        align:'center',
        render: (row) => (<ul className="list-inline m-0">                
           {rtnInvsData?.returnyesno===0 && rtnInvsData?.transactiontype!=3?(<li className="list-inline-item">
                    <button className="btn btn-danger m-0 rounded-0"
                      onClick={() => handleDelete(row)}
                      type="button" data-toggle="tooltip" data-placement="top" title="Delete"><i className="fa fa-trash"></i></button>
                </li>):(<i className="fa fa-check"></i>)}
            </ul>
        )
    }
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
    },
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
    name: "Transaction Date",
    selector:row => (moment(row.transactiondate).format("DD-MM-yyyy")),
    center:true,
    width:"120px",
    sortable: true,
   },
   {
    name: "Payment Mode",
    selector: "paymentmode",
    center:true,
    sortable: true,
   },
   {
    name: "Discount",
    selector: "discountamount",
    right:true,
    width:"80px",
    sortable: true,
   },
   {
    name: "Total Amount",
    selector: "totalamount",
    right:true,
    width:"80px",
    sortable: true
   },
   {
    name: "Paid Amount",
    selector: "paidamount",
    right:true,
    width:"80px",
    sortable: true,
   },
   {
    name: "Due Amount",
    selector: "dueamount",
    right:true,
    width:"80px",
    sortable: true,
   },
   {
    name: "Show Details",
    sortable: false,
    center:true,
    width:"150px",
    selector: (row) => (
        <div className="pull-right">
            <ul className="list-inline m-0">
                <li className="list-inline-item" style={{margin:"0px"}}>
                    <button
                    className="btn btn-success btn-sm rounded-0"
                    style={{fontSize:"10px",color:"white",fontWeight:"bold"}}
                    onClick={() => handleView(row)}
                    type="button"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="View Details" > View <i className="fa fa-eye"></i>
                    </button>
                </li>
            </ul>
        </div>
    ),
}
];  


const UpdateItemQuantityFn = async (val,id) => 
{
    if(val>=0)
    {              
        let findNo= rtnInvsData.dataList.filter(f=>f.itemid===id)[0];
        if(findNo.requestedqty>=val)
        {
            findNo.quantity=val;
            var oldTk=findNo.amount;
            findNo.discountamount=findNo.discount*findNo.quantity;
            findNo.amount=((findNo.salerate- findNo.discount)*findNo.quantity);
            loadGrandTotal(findNo.amount-oldTk);
        }
        else
            toast.warning('Please, checking your stock quantity!!');
    }
    else
        toast.warning('Please, checking your stock quantity!!');
}

const handleDelete = (row) => {
    confirmAlert({
        customUI: ({ onClose }) => {
            return (
                <div className="alert alert-success">
                    <h1>Are you sure?</h1>
                    <p>You want to delete this record?</p>
                    <button className="btn btn-danger" onClick={onClose}>
                        No
                    </button>{" "}
                    <button
                        className="btn btn-success"
                        onClick={() => {
                            setSalesItemList((c)=>c.filter((f)=>f.itemid!==row.itemid));
                            loadGrandTotal(-row.amount);
                            onClose();
                        }}
                    >
                        Yes, Delete it!
                    </button>
                </div>
            );
        },
    });
};

const loadGrandTotal =(x)=>{
    var gTk= grandTotal +x;
    setGrandTotal(gTk);
}
const returnInvoiceFn = async () => {  
    var data={
        id:rtnInvsData.id,
        memberid:rtnInvsData.membershipid,
        requistiontype:rtnInvsData.requistiontype,
        transactiondate:null,
        mobilenumber:rtnInvsData.mobilenumber,
        address:rtnInvsData.address,
        membershipno:rtnInvsData.membershipno,
        totalamount:grandTotal,
        paidamount:0,
        dueamount:grandTotal,
        storeid:rtnInvsData.storeid,
        paymentmode:0,
       // salaryyesno:rtnInvsData.salaryyesno,
        payrollid:rtnInvsData.payrollid,
        payrollconnectid:rtnInvsData.payrollconnectid,
        DataList:salesItemList
    }
    var fdata = { ...data, ...globalValue };
        await instance.post('fsm_transaction/invoicereturnadd', fdata).then((res) => {
            loadInvoiceOptions();
            searchLoadOptions();
            if(res.data.res.id===1 || res.data.res.id===2)
                toast.success(res.data.res.result);
                //toast.success('Return has been completed!!');
            else
                toast.warning(res.data.res.result);
        });
};


return (
        <div>
        <ToastLoad />
        <div id="accordion">   
            <div className="card-body">
                <div className="row">
                    <div className="form-group col-md-4">                                    
                                     <div className="row" style={{ backgroundColor: "#006880", paddingTop: "10px", paddingBottom: "2px" }}>
                                        
                                        <div className="form-group col-md-12">
                                                <div className="row">
                                                    <div className="form-group col-md-12">
                                                        <div className="form-horizontal" style={{padding:"20px 20px 5px"}}>

                                                            {/* <div className="row form-group">
                                                                <CInputGroup className="col-md-12">
                                                                    <CInputGroupText style={{background: "#2eb85c",fontWeight: "bold",fontSize: "14px",color:"white"}} className=" required"> Select Store </CInputGroupText>
                                                                    <Controller
                                                                            control={control}
                                                                            name="storeid"
                                                                           // styles={{width:"100px"}}
                                                                            render={({ onChange }) => (
                                                                            <Select
                                                                            styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }),width:"100px" }}
                                                                            options={storeData ? storeData : []}
                                                                            onChange={(val) => { onChange((val.value, val.label), setSelectedStore({ label: val.label, value: val.value})); }}
                                                                            value={{ label: selectedStore.label ? selectedStore.label : "", value: selectedStore.value ? selectedStore.value : ""}}
                                                                            />
                                                                            )}
                                                                            
                                                                    />
                                                                </CInputGroup>
                                                            </div> */}
                                                    <div className="row form-group" >
                                                        <label className="col-md-3 control-label required" 
                                                        style={{
                                                                fontSize:"13px", 
                                                                color:"white", 
                                                                background:"rgb(46, 184, 92)",
                                                                marginBottom:"0px",
                                                                marginLeft:"15px",
                                                                marginRight:"-15px",
                                                                paddingTop:"8px",
                                                                fontWeight:"bolder"
                                                            }}
                                                            >Select Store:</label>
                                                        <div className="col-md-9" style={{margin:"none"}}>
                                                        <Controller
                                                                control={control}
                                                                name="storeid"
                                                                render={({ onChange }) => (
                                                                <Select
                                                                styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                                options={storeData ? storeData : []}
                                                                onChange={(val) => { onChange((val.value, val.label), setSelectedStore({ label: val.label, value: val.value})); }}
                                                                value={{ label: selectedStore.label ? selectedStore.label : "", value: selectedStore.value ? selectedStore.value : ""}}
                                                                />
                                                                )}
                                                                
                                                        />
                                                        </div>
                                                    </div>

                                                    <div className="row form-group">
                                                    <CInputGroup className="col-md-12">
                                                            <CInputGroupText style={{background: "#2eb85c",fontWeight: "bold",fontSize: "14px",color:"white"}}>Transaction Date</CInputGroupText>
                                                            <CInput 
                                                            type="date" 
                                                            style={{height: "40px",fontSize: "15px"}}
                                                            id="transactiondate"
                                                            value={transactionDate}
                                                            onChange={(e) => {
                                                                setTransactionDate(e.target.value);
                                                            }}
                                                            />
                                                        </CInputGroup>
                                                    </div>



                                                            <div className="row form-group">                                       
                                                                <CInputGroup className="col-md-12">
                                                                    <CInputGroupText style={{background: "#2eb85c",fontWeight: "bold",fontSize: "15px",color:"white"}}>Invoice Number</CInputGroupText>
                                                                    <CInput type="text" style={{height: "40px",fontSize: "15px"}} name="invnumber" min="0" step="1" value={invNumber}
                                                                            onChange={e => { setInvNumber(e.target.value);}}
                                                                            onKeyPress={(e)=>{
                                                                                if(e.key=="Enter")
                                                                                { 
                                                                                searchLoadOptions();
                                                                                //toast.success(e.key); 
                                                                                } }} 
                                                                                autocomplete="off" 
                                                                     />
                                                                    <CInputGroupText className="fa fa-search" onClick={(e)=>{searchLoadOptions();}}
                                                                     style={{background: "#2eb85c",
                                                                     fontWeight: "bold",
                                                                     fontSize: "13px",
                                                                     color:"white",
                                                                     cursor:"pointer"}}></CInputGroupText>
                                                                </CInputGroup>
                                                            </div>
                                                        </div>
                                                    </div>                     
                                                </div> 
                                        </div> 
                                    </div> 
                {rtnInvsData?.id>0?(
                                    <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px", paddingBottom: "2px" }}>
                                        <div className="form-group col-md-12">
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Invoice Number : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{rtnInvsData.invoicenumber} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Member ID : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{rtnInvsData.membershipno} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Empployee Id : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{rtnInvsData.empcode} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Member Name : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{rtnInvsData.membername} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Mobile Number : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{rtnInvsData.mobilenumber}</label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Member Address : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{rtnInvsData.address}</label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Transaction Date : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{moment(rtnInvsData.transactiondate).format("DD-MM-yyyy")} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Delivery Date : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{rtnInvsData.deliverydate? (moment(rtnInvsData.deliverydate).format("DD-MM-yyyy")):''} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Confirm Date : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{rtnInvsData.confirmdate? (moment(rtnInvsData.confirmdate).format("DD-MM-yyyy")):''} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Payment Mode : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{rtnInvsData.paymentmode} </label>
                                            </div>
                                        </div>
                                    </div>
                                ):''}
                                
                                {rtnInvsData?.returnyesno===0 && rtnInvsData?.transactiontype!=3 && salesItemList?.length>0?(
                                    <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px", paddingBottom: "2px" }}>
                                        <div className="form-group col-md-12">
                                            <div className="row form-group">
                                                <div className="col-md-12">
                                                    <ul className="list-inline m-0">
                                                        <li className="list-inline-item pull-right">
                                                            <button type="submit" className="btn btn-success" data-toggle="tooltip" data-placement="top" title="Save" onClick={returnInvoiceFn}><i className="fa fa-floppy-o"></i> Submit</button>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>)
                                    :''}
                    </div> 
                    <div className="form-group col-md-8">
                        <div className="form-group col-md-12" style={{ backgroundColor: "rgb(0 232 196)", color: "White" }}>
                            {rtnInvsData?.id > 0?(
                                      <div className="tab-content">
                                            <div className="tab-pane fade show active" id="home" style={{ marginTop: "0px" }}>
                                                <h2 className="text-center" style={{padding:"10px 10px 10px 15px"}}>Item List</h2>
                                                <Grid container spacing={1}>
                                                <Grid item xs={12}>
                                                    {salesItemList ? (
                                                                        <MaterialTable
                                                                            icons={tableIcons}
                                                                            title=""
                                                                            nodeRef={nodeRef}
                                                                            columns={columns}
                                                                            data={salesItemList}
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
                            ):''}
                         {rtnInvsData?.id > 0?(   
                            <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", padding: "15px 15px 10px" }}>
                                <label className="col-md-12 control-label" style={{color:"white",textAlign:"right"}}> Grand Total : {grandTotal}</label>  
                            </div>
                        ):''}   
                        </div>                        
                    </div>
                </div> 
            </div>                     
            <div className="card-body">
                    <div className="row">         
                        <div className="form-group col-md-12" style={{ backgroundColor: "#006880", paddingTop: "10px", paddingBottom: "2px" }}>                           
                            <div className="row form-group" >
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
                                ) : (<LoaderBar />)}
                                <br />
                                </Grid>
                            </Grid>                          
                            </div>
                        </div>
                    </div>
            </div>
        </div>
    </div >
    )
}

export default SalesReturnList