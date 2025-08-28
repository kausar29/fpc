import React, { useContext, useEffect, useState,useRef } from 'react';
import {CInputGroup,CInputGroupPrepend,CInputGroupText,CInput}  from '@coreui/react';
import { useForm,Controller } from 'react-hook-form';
import  Select from "react-select";
import { yupResolver } from '@hookform/resolvers/yup';

import moment from "moment";
import { useHistory, useParams } from 'react-router';
import { toast } from 'react-toastify';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import LoaderBar from 'src/reusable/LoaderBar';
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import { confirmAlert } from "react-confirm-alert";
import tableIcons from "src/views/table_mui/TableMui";
import $ from "jquery";

function DeliveryView() {
    const history = useHistory();
    const nodeRef = useRef(null);
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const numberStyle = { width:'100%',height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem",padding:"5px",textAlign:"right" };
    const globalValue = useContext(GlobalValue);
    
    const [itemData, setItemData] = useState([]);
    const [salesRateData, setSalesRateData] = useState({ id: 0, rate: 0,localrate:0,description:"",discount:0,quantity:0,limitqty:0 });
    const [showInputField, setShowInputField] = useState(0);
    const [editdata, seteditdata] = useState(null);
    const [salesItemList, setSalesItemList] = useState([]);
    const [grandTotal, setGrandTotal] = useState(0);
    const [dueAmount, setDueAmount] = useState(0);
    const [paidAmount, setPaidAmount] = useState(0);
    const [changeAmount, setChangeAmount] = useState(0);

    const [selectedItem, setSelectedItem] = useState({ value: 0, label: "",description:"",itemcode:"",barcode:"",weight:0 });
    const [quantity, setQuantity] = useState(0);

    const backToList = () => {
        history.goBack();
        reset();

    }
    const { Id } = useParams();
    const { register, control, reset } = useForm({
        mode: "onTouched",
        resolver: yupResolver({ stripUnknown: true, abortEarly: false }),
    });

    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 
        
            GetByID();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, []);

    const GetByID = async () => {
        //debugger;
        const result = await instance.post(`fsm_transaction/getbyid/${Id}`);
        setShowInputField(1);
        //setShowInputField(result.data.res.completed);
        seteditdata(result.data.res);
        setSalesItemList(result.data.res.dataList);
        setGrandTotal(result.data.res.totalamount);
        setDueAmount(result.data.res.dueamount);
        loadItemOptions(result.data.res.storeid,result.data.res.membershipid,
            result.data.res.itemgroupid==0?-1:result.data.res.itemgroupid);
    };
    const loadItemOptions = (x,y,z) => {
        if(showInputField===0){
        instance.post(`common/getfsmcommondropdownitems/${z}/${x}/0/${y}`).then((res) => {
            //debugger;
            setItemData(res.data.res);});
        }
    };
    const loadSalesRateOptions = (x) => {
        instance.post(`fsm_transaction/getsalesratebymember/${x}/${editdata.storeid}/${editdata.membershipid}`).then((res) => {
            setSalesRateData(res.data.res);
            setQuantity(res.data.res.limitqty > 0 ? res.data.res.quantity : 0);
        });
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
          width:"50%"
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
          return showInputField===0?(
            <input
              type="text"
              style={numberStyle}
              //style={{textAlign:"right"}}
              center={true}
              id="quantity"
              defaultValue={props.quantity}
              key={props.id}
              min="0"
              onChange={(e) => { UpdateItemQuantityFn(e, e.target.value, props.itemid);}}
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
           {showInputField===0?(<li className="list-inline-item">
                    <button className="btn btn-danger m-0 rounded-0"
                      onClick={() => handleDelete(row)}
                      type="button" data-toggle="tooltip" data-placement="top" title="Delete"><i className="fa fa-trash"></i></button>
                </li>):(<i className="fa fa-check"></i>)}
            </ul>
        )
    },
    ]; 


    const addItem = () => {
        debugger
        if(salesRateData.rate!=0 && quantity!=0 && salesRateData.quantity>=quantity)
        {
            let findNo=salesItemList.filter(f=>f.itemid==selectedItem.value);
            if(findNo.length==0)
            {
                const replacementList = [...salesItemList, {id:salesItemList.length+1,
                itemid:selectedItem.value,
                itemname:selectedItem.label,
                quantity:quantity,
                itemdescription: salesRateData.discount==0?selectedItem.label:(selectedItem.label+" - " +salesRateData.description),
                weightremarks:selectedItem.weight +" "+selectedItem.description,
                weight:selectedItem.weight,
                salerate:salesRateData.rate,
                localrate:salesRateData.localrate,
                discount:salesRateData.discount,
                discountamount:salesRateData.discount*quantity,
                amount:(salesRateData.rate- salesRateData.discount)*quantity,
                newtrnno:0 }];
                setSalesItemList(replacementList);
                loadGrandTotal((salesRateData.rate- salesRateData.discount)*quantity);
                setSelectedItem({ value: 0, label: "",description:"",itemcode:"",barcode:"",weight:0 });
                setSalesRateData({ id: 0, rate: 0,localrate:0,description:"",discount:0,quantity:0,limitqty:0 });
                setQuantity(0);
            } 
            else
                toast.warning('This "'+selectedItem.label+'" already existed !!');
        }
        else
            toast.warning('Please, checking your stock quantity!!');        
    };

    const UpdateItemQuantityFn = async (e, val,id) => {
        if(val>0)
        {
            instance.post(`fsm_transaction/getquantitybymember/${id}/${editdata.storeid}/${editdata.membershipid}`).then((res) => {   
            debugger                 
            let findNo= salesItemList.filter(f=>f.itemid===id)[0];
            //if((res.data.res+findNo.quantity)>=val)
          if ((res.data.res.limitqty>0?res.data.res.limitqty==val?1:0:1)==1 
            && (res.data.res.quantity+(findNo.newtrnno==0?0:findNo.quantity)) >= val)
            {
                findNo.quantity=val;
                var oldTk=findNo.amount;
                findNo.discountamount=findNo.discount*findNo.quantity;
                findNo.amount=((findNo.salerate- findNo.discount)*findNo.quantity);
                loadGrandTotal(findNo.amount-oldTk);
            }
            else {
                e.target.value = findNo.quantity;
                toast.warning("Please, checking your stock quantity!!");
              }
            });
        }
    }

    const loadGrandTotal =(x)=>{
        var gTk= grandTotal +x;
        setGrandTotal(gTk);
        setDueAmount(gTk-(editdata.discountamount+editdata.paidamount));
        setPaidAmount(0);
        setChangeAmount(0);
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
     

    const handleMasterDelete = async () => {
        instance
      .post("fsm_transaction/gettrninvoicestatuschanged", { ...{
        id: editdata.id,
        completed: 2,
      }, ...globalValue })
      .then((res) =>  { backToList(); });
    };
 
    const invoiceUpdateFn = async () => {  
        //debugger;        
        if(salesItemList.length>0 && editdata.id>0){    
        var data={
            id:editdata.id,
            memberid:editdata.membershipid,
            transactiontype:editdata.transactiontype,
            requistiontype:editdata.requistiontype,
            transactiondate:editdata.transactiondate,
            mobilenumber:editdata.mobilenumber,
            address:editdata.address,
            totalamount:grandTotal,
            paidamount:editdata.paidamount+(paidAmount),
            dueamount:editdata.dueamount+(changeAmount+(paidAmount==0?dueAmount:0)),
            storeid:editdata.storeid,
            completed:1,
            adminyesno:1,
            DataList:salesItemList
        }
        instance.post('fsm_transaction/createupdate', { ...data, ...globalValue })
        .then((res) => { backToList(); });  
    }
}


    return (
        <div>
        <ToastLoad />
            { editdata?.id > 0
                ? ( <div id="accordion">
                        <div className="card-body">
                            <div className="row">
                                <div className="form-group col-md-4">
                                    {showInputField===0?(
                                     <div className="row" style={{ backgroundColor: "#006880", paddingTop: "10px", paddingBottom: "2px" }}>
                                        <div className="form-group col-md-12">
                                                <div className="row">
                                                    <div className="form-group col-md-12">
                                                        <div className="form-horizontal" style={{padding:"20px 20px 5px"}}>
                                                        
                                                            <div className="row form-group">
                                                                <label className="col-md-3 control-label required" style={{color:"white"}}>Select Item : </label>
                                                                <div className="col-md-9">
                                                                    <Controller control={control}
                                                                                name="itemid"
                                                                                render={({ onChange })=>(
                                                                                <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                                                        options={itemData ? itemData : []}
                                                                                        onChange={(val) => { 
                                                                                            onChange((val.value, val.label),  
                                                                                            setQuantity(0),
                                                                                            setSelectedItem({ value: val.value, label: val.label,description:val.description,itemcode:val.code,barcode:val.barcode,weight:val.weight }),
                                                                                            loadSalesRateOptions(val.value));
                                                                                        }}
                                                                                        value={{ label: selectedItem.label ? selectedItem.label : "", value: selectedItem.value ? selectedItem.value : 0 }}
                                                                                    />
                                                                                    )}
                                                                        //  rules={{ required: "Please Select" }}
                                                                            />
                                                                </div>
                                                            </div>

                                                            <div className="row form-group">
                                                                <label className="col-md-3 control-label required" style={{color:"white"}}>Quantity : </label>                                          
                                                                <CInputGroup className="col-md-9">
                                                                    <CInput type="number" readOnly={salesRateData.limitqty==0?false:true} style={{height: "30px"}} name="quantity" min="0" step="1" value={quantity} onChange={e => { setQuantity(e.target.value);}} />
                                                                    <CInputGroupPrepend>
                                                                    <CInputGroupText style={{background: "#2eb85c",fontWeight: "bold",fontSize: "13px",color:"white"}}>Qty:{salesRateData.quantity}</CInputGroupText>
                                                                    <CInputGroupText style={{background: "burlywood",fontWeight: "bold",fontSize: "13px"}}>{selectedItem.description}</CInputGroupText>                                                        
                                                                    <CInputGroupText style={{background: "#2eb85c",fontWeight: "bold",fontSize: "13px",color:"white"}}>Price : {salesRateData.rate>0?(salesRateData.rate- salesRateData.discount):0}</CInputGroupText>
                                                                    </CInputGroupPrepend>
                                                                </CInputGroup>
                                                            </div>
                                                            <div className="row form-group">
                                                                <div className="col-md-12">
                                                                    <button type="submit" className="btn btn-primary pull-right"  data-toggle="tooltip" title="Add Item" onClick={addItem} >
                                                                        <i className="fa fa-plus-circle"></i> Add
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>                     
                                                </div> 
                                        </div> 
                                    </div>
                                    ) :''}
                                    <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px", paddingBottom: "2px" }}>
                                        <div className="form-group col-md-12">
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Invoice Number : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{editdata.invoicenumber} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Member ID : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{editdata.membershipno} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Employee ID : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{editdata.empcode} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Member Name : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{editdata.membername} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Mobile Number : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{editdata.mobilenumber}</label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Member Address : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{editdata.address}</label>  
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Transaction Date : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{moment(editdata.transactiondate).format("DD-MM-yyyy")} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Delivery Date : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{editdata.deliverydate? (moment(editdata.deliverydate).format("DD-MM-yyyy")):''} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Confirm Date : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{editdata.confirmdate? (moment(editdata.confirmdate).format("DD-MM-yyyy")):''} </label>
                                            </div>
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Payment Mode : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{editdata.paymentmode} </label>
                                            </div>
                                        </div>
                                    </div>

                                    {showInputField===0?(
                                    <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px", paddingBottom: "2px" }}>
                                        <div className="form-group col-md-12">
                                            <div className="row form-group">
                                                <div className="col-md-12">
                                                    <ul className="list-inline m-0">
                                                        <li className="list-inline-item pull-left">
                                                            <button type="button" onClick={handleMasterDelete} className="btn btn-danger" data-toggle="tooltip" data-placement="delete" title="Reject" >Reject <i className="fa fa-trash"> </i></button>
                                                        </li>
                                                        <li className="list-inline-item pull-right">
                                                            <button type="submit" className="btn btn-success" data-toggle="tooltip" data-placement="top" title="Save" onClick={invoiceUpdateFn}><i className="fa fa-floppy-o"></i> Delivery</button>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>)
                                    :''}
                                    
                                    <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px" }}>
                                        <div className="form-group col-md-12">
                                            <div className="row form-group" style={{marginBottom:"0px"}} > 
                                                <div className="col-md-12">
                                                    <ul className="list-inline m-0" style={{textAlign:"center"}}>
                                                        <li className="list-inline-item">
                                                            <button type="button" onClick={backToList} className="btn btn-info" data-toggle="tooltip" data-placement="Back" title="Close" ><i className="fa fa-arrow-left"> </i> Back</button>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="form-group col-md-8">
                                    <div className="form-group col-md-12" style={{ backgroundColor: "rgb(0 232 196)", color: "White" }}>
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
                                        
                                        <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", padding: "15px 15px 10px" }}>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Grand Total : <label style={{width:'150px'}}>{grandTotal}</label></div>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Discount Amount : <label style={{width:'150px'}}>{editdata.discountamount}</label></div>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Paid Amount : <label style={{width:'150px'}}>{editdata.paidamount}</label></div>
                                        </div>
                                        <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", padding: "15px 15px 10px" }}>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Payable Amount : <label style={{width:'150px'}}>{dueAmount}</label></div>
                                        </div>
                                        <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", padding: "15px 15px 10px" }}>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Receiving Amount :
                                            <input type='number' style={{marginLeft:'5px',width:'150px',color:"black",textAlign:"right"}}
                                                    value={paidAmount} onChange={e => { 
                                                        setPaidAmount(e.target.value);
                                                        setChangeAmount(e.target.value==0?0:dueAmount-e.target.value);
                                                    }} /></div>                                            
                                        </div>
                                        <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", padding: "15px 15px 10px" }}>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>{changeAmount>0?'Due':'Change'} Amount : <label style={{width:'150px'}}>{ Math.abs(changeAmount)}</label></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                   )
                : ( <LoaderBar />)
            } 
        </div>
    )
}

export default DeliveryView
