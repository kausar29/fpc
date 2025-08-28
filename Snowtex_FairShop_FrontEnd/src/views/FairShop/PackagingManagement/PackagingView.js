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
import { func } from 'prop-types';

function DeliveryView() {
    const history = useHistory();
    const nodeRef = useRef(null);
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const numberStyle = { width:'100%',height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem",padding:"5px",textAlign:"right" };
    const globalValue = useContext(GlobalValue);
    
    const [showInputField, setShowInputField] = useState(0);
    const [editdata, seteditdata] = useState(null);
    const [processCostList, setProcessCostList] = useState([]);
    const [polyData, setPolyData] = useState([]);
    const [selectedPoly, setSelectedPoly] = useState({ value: 0, label: "",smv:0,masterid:1,itemid:0});
    const [quantity, setQuantity] = useState(0);
    const [costTotal,setCostTotal]=useState(0);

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
        const result = await instance.post(`fsm_transaction/getbyid/${Id}`);
        //debugger
        setShowInputField(result.data.res.approval);
        seteditdata(result.data.res);
      //  debugger;
        instance
        .post(`common/getdropdownpermitcalltype/fsm_poly/-1/1`)
        .then((res) => {
            setPolyData(res.data.res.filter(s=>s.masterid==1));

            if(result.data.res.approval===0 && result.data.res.processingcost===0)
                    loadCostTotalFn(res.data.res.filter(s=>s.masterid==0).map(s=>(addCostFn(s,s.value,1))));
            else
                loadInitalProcessingListFn();
        });
    };

    function loadInitalProcessingListFn(){
        instance
        .post(`fsm_transaction/getprocessingcost/${Id}`)
        .then((res) => {
            debugger;
            loadCostTotalFn(res.data.res);
        });
    }

    const columnsInv = [
        {
          title: "SL",
          field: "id",
          width:"50",
          filtering: false,
          render: (rowData) =>
            rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
            align:'center'
        },
    
        {
          title: "Cost Name",
          field: "itemname",
          filtering: true,
          width:"30%",
          align:'left',
        },
        {
         title: "Per Unit Price",
          field: "salerate",
          filtering: true,
          align:'center'
        },
       {
        title: "Quantity",
         field: "quantity",
         render: (props) => {
            return showInputField===0 && props.weight===1?(
              <input
                type="text"
                style={numberStyle}
                //style={{textAlign:"right"}}
                center={true}
                id="quantity"
                defaultValue={props.quantity}
                key={props.id}
                min="0"
                onChange={(e) => { UpdateItemQuantityFn(e, e.target.value, props.itemid); }}
              />
            ):props.quantity;
          },
         filtering: true,
        align:'right'
       },
       {
        title: "Total Cost Amount",
         filtering: true,
         field: "amount",
         align:'right'
       },
       {
        title: "Action",
        filtering: false,
        align:'center',
        render: (row) => (<ul className="list-inline m-0">                
           {showInputField===0 && row.weight===1?(<li className="list-inline-item">
                    <button className="btn btn-danger m-0 rounded-0"
                      onClick={() => handleDelete(row)}
                      type="button" data-toggle="tooltip" data-placement="top" title="Delete"><i className="fa fa-trash"></i></button>
                </li>):(<i className="fa fa-check"></i>)}
            </ul>
        )
    }
    ]; 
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
       }
    ]; 


    const addItem = () => {
        debugger
        if(selectedPoly.smv>0 && quantity>0)
        {
            let findNo=processCostList.filter(f=>f.itemid==selectedPoly.value);
            if(findNo.length==0)
            {
                loadCostTotalFn([...processCostList, addCostFn(selectedPoly,processCostList.length+1,quantity)]);
                setSelectedPoly({ value: 0, label: "",smv:0,masterid:1,itemid:0});
                setQuantity(0);
            } 
            else
                toast.warning('This "'+selectedPoly.label+'" already existed !!');
        }
        else
            toast.warning('Please, checking your stock quantity!!');        
    };

    
function addCostFn(x,id,quantity){
   return { 
            id: id,
            itemid:x.value,
            itemname: x.label,
            salerate:x.smv,
            quantity:quantity,
            weight:x.masterid,
            amount: (quantity*x.smv).toFixed(2)
    };
}
function loadCostTotalFn(x) {
    debugger
            let total = 0;
            x.forEach(function(num) {
                total += parseFloat(num.amount);
            });
            setCostTotal(total);
            setProcessCostList(x);
};

const UpdateItemQuantityFn = async (e, val,id) => {
    debugger;
    if(val>0)
    {               
        let findNo= processCostList.filter(f=>f.itemid===id)[0];
        if(findNo!=null)
        {
            findNo.quantity=val;
            findNo.amount=(val*findNo.salerate).toFixed(2);
            loadCostTotalFn([...processCostList.filter(f=>f.itemid!==id), findNo]);
        }
        else {
            e.target.value = findNo.quantity;
            toast.warning("Please, checking your stock quantity!!");
          }
    }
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
                                loadCostTotalFn(processCostList.filter(f=>f.itemid!==row.itemid));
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
      
    const invoiceUpdateFn = async () => {  
        var data={
            id:editdata.id,
            memberid:editdata.membershipid,
            transactiontype:editdata.transactiontype,
            requistiontype:editdata.requistiontype,
            transactiondate:editdata.transactiondate,
            mobilenumber:editdata.mobilenumber,
            address:editdata.address,
            totalamount:editdata.totalamount,
            paidamount:editdata.paidamount,
            dueamount:editdata.dueamount,
            storeid:editdata.storeid,
            completed:editdata.completed,
            adminyesno:1,
            DataList:processCostList
        }
        var fdata = { ...data, ...globalValue };
        instance.post('fsm_transaction/postprocessingcostsave', fdata).then((res) => {
            if(res.data.res.id===1)
                backToList();
            else
                toast.warning(res.data.res.result);
        }); 
    };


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
                                                                <label className="col-md-4 control-label required" style={{color:"white"}}>Select Poly Size : </label>
                                                                <div className="col-md-8">
                                                                    <Controller control={control}
                                                                                name="itemid"
                                                                                render={({ onChange })=>(
                                                                                <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                                                        options={polyData ? polyData : []}
                                                                                        onChange={(val) => { 
                                                                                            onChange((val.value, val.label),  
                                                                                            setQuantity(val.value==0?0:1),
                                                                                            setSelectedPoly({ value: val.value, label: val.label,smv:val.smv,masterid:val.masterid,itemid:val.itemid }));
                                                                                        }}
                                                                                        value={{ label: selectedPoly.label ? selectedPoly.label : "", value: selectedPoly.value ? selectedPoly.value : 0 }}
                                                                                    />
                                                                                    )}
                                                                        //  rules={{ required: "Please Select" }}
                                                                            />
                                                                </div>
                                                            </div>

                                                            <div className="row form-group">
                                                                <label className="col-md-4 control-label required" style={{color:"white"}}>Quantity : </label>                                          
                                                                <CInputGroup className="col-md-8">
                                                                    <CInput type="number" style={{height: "30px"}} name="quantity" min="0" step="1" value={quantity} onChange={e => { setQuantity(e.target.value);}} />
                                                                    <CInputGroupPrepend>                                                       
                                                                    <CInputGroupText style={{background: "#2eb85c",fontWeight: "bold",fontSize: "13px",color:"white"}}>Per Unit (TK.) : {selectedPoly.smv}</CInputGroupText>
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

                                   
                                    <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px", paddingBottom: "2px" }}>
                                        <div className="form-group col-md-12">
                                            <div className="row form-group">
                                                <div className="col-md-12">
                                                    <ul className="list-inline m-0">
                                                        <li className="list-inline-item pull-left">                                                            
                                                        <button type="button" onClick={backToList} className="btn btn-info" data-toggle="tooltip" data-placement="Back" title="Close" ><i className="fa fa-arrow-left"> </i> Back</button>
                                                        </li>
                                                        {showInputField===0?(
                                                        <li className="list-inline-item pull-right">
                                                            <button type="submit" className="btn btn-success" data-toggle="tooltip" data-placement="top" title="Save" onClick={invoiceUpdateFn}><i className="fa fa-floppy-o"></i> Save Process Cost</button>
                                                        </li>) :''}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="form-group col-md-8">
                                    
                                <div className="form-group col-md-12" style={{ backgroundColor: "#aad7aa", color: "White" }}>
                                        <div className="tab-content">
                                            <div className="tab-pane fade show active" id="home" style={{ marginTop: "0px" }}>
                                                <h2 className="text-center" style={{padding:"10px 10px 10px 15px",fontWeight:"bold"}}>All Processing Cost List</h2>
                                                <Grid container spacing={1}>
                                                <Grid item xs={12}>
                                                    {processCostList ? (
                                                                        <MaterialTable
                                                                            icons={tableIcons}
                                                                            title=""
                                                                            nodeRef={nodeRef}
                                                                            columns={columnsInv}
                                                                            data={processCostList}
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
                                                                                backgroundColor: "green",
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
                                        
                                        <div className="row" style={{ backgroundColor: "#aad7aa", padding: "15px 15px 10px" }}>
                                            <div className="col-md-12" style={{color:"#000",fontWeight:"bold",textAlign:"right"}}>Total Processing Cost : <label style={{width:'150px'}}>{costTotal.toFixed(2)}</label></div>
                                            <div className="col-md-12" style={{color:"#000",fontWeight:"bold",textAlign:"right"}}>Payable Amount : <label style={{width:'150px'}}>{editdata.dueamount}</label></div>
                                        </div>
                                        <div className="row" style={{ backgroundColor: "#00c851",marginTop:"10px", padding: "15px 15px 10px" }}>
                                            <div className="col-md-12" style={{color:"#000",fontWeight:"bold",textAlign:"right"}}>Net Payable Amount : <label style={{width:'150px'}}>{(editdata.dueamount+costTotal).toFixed(2)}</label></div>
                                        </div>
                                    </div>
                                    <div className="form-group col-md-12" style={{ backgroundColor: "rgb(0 232 196)", color: "White" }}>
                                        <div className="tab-content">
                                            <div className="tab-pane fade show active" id="home" style={{ marginTop: "0px" }}>
                                                <h2 className="text-center" style={{padding:"10px 10px 10px 15px"}}>Invoice Order List</h2>
                                                <Grid container spacing={1}>
                                                <Grid item xs={12}>
                                                    {editdata.dataList ? (
                                                                        <MaterialTable
                                                                            icons={tableIcons}
                                                                            title=""
                                                                            nodeRef={nodeRef}
                                                                            columns={columns}
                                                                            data={editdata.dataList}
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
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Grand Total : <label style={{width:'150px'}}>{editdata.totalamount}</label></div>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Discount Amount : <label style={{width:'150px'}}>{editdata.discountamount}</label></div>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Paid Amount : <label style={{width:'150px'}}>{editdata.paidamount}</label></div>
                                        </div>
                                        <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", padding: "15px 15px 10px" }}>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Payable Amount : <label style={{width:'150px'}}>{editdata.dueamount}</label></div>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Processing Cost : <label style={{width:'150px'}}>{costTotal.toFixed(2)}</label></div>
                                        </div>
                                        <div className="row" style={{ backgroundColor: "#00c851",marginTop:"10px", padding: "15px 15px 10px" }}>
                                            <div className="col-md-12" style={{color:"white",textAlign:"right"}}>Net Payable Amount : <label style={{width:'150px'}}>{(editdata.dueamount+costTotal).toFixed(2)}</label></div>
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
