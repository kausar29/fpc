import React, { useContext, useEffect, useState,useRef } from 'react';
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
import tableIcons from "src/views/table_mui/TableMui";
import $ from "jquery";

function LocationAssignView() {
    const history = useHistory();
    const nodeRef = useRef(null);
    const globalValue = useContext(GlobalValue);
    
    const [showInputField, setShowInputField] = useState(0);
    const [editdata, seteditdata] = useState(null);
    const [locationData, setLocationData] = useState([]);
    const [deliveryPointData, setDeliveryPointData] = useState([]);
    const [selectedLocation, setSelectedLocation] = useState({ value: 0, label: "" });
    const [selectedDeliveryPoint, setSelectedDeliveryPoint] = useState({ value: 0, label: "" });

    const backToList = (type) => {
       /// history.goBack();
        reset();
      localStorage.setItem('locationAssigned', type);
        window.close(); 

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
            loadLocationMappingOptions();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, []);






    const GetByID = async () => {
        const result = await instance.post(`fsm_transaction/getbyid/${Id}`);
        setShowInputField(result.data.res.approval);
        setSelectedLocation({ value: result.data.res.lockerid, label: result.data.res.lockermame });
        setSelectedDeliveryPoint({value: result.data.res.locationmappingid, label: result.data.res.deliverypoint });
        seteditdata(result.data.res);
        loadDeliveryPointOptions(result.data.res.lockerid);
    };
    
    const loadLocationMappingOptions = () => {
         instance
          .post(`common/getfsmcommonselectbyhierarchy/Location Mapping/0/0/0/`)
          .then((res) => {
            setLocationData(res.data.res);
          });
      };

    const loadDeliveryPointOptions = (x) => {
        instance
         .post(`fsm_transaction/getlocationtrackingbyrack/${x}`)
         .then((res) => {
            setDeliveryPointData(res.data.res);
           // setSelectedDeliveryPoint({ value: 0, label: "" });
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
        align:'center'
       }
    ]; 

const invoiceUpdateFn = async () => {
    if(editdata.locationmappingid!=selectedDeliveryPoint.value)
    {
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
            completed:editdata.completed,
            storeid:editdata.storeid,
            adminyesno:1,
            locationid:selectedDeliveryPoint.value,
            DataList:editdata.dataList
        }
        var fdata = { ...data, ...globalValue };
        instance.post('fsm_transaction/deliverypointupdate', fdata).then((res) => {
            if(res.data.res.id===9){
                toast.success('This "'+editdata.invoicenumber+'" locker number has been set!!');
                backToList("true");
            }
            else 
                toast.warning(res.result.data.res);
        });  
    }
    else
        toast.warning('Please, select to your locker number !!');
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
                                                                <label className="col-md-4 control-label required" style={{color:"white"}}>Select Location Point : </label>
                                                                <div className="col-md-8">
                                                                    <Controller control={control}
                                                                                name="lockerid"
                                                                                render={({ onChange })=>(
                                                                                <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                                                        options={locationData ? locationData : []}
                                                                                        onChange={(val) => { 
                                                                                            onChange((val.value, val.label),
                                                                                            setSelectedLocation({ value: val.value, label: val.label }),
                                                                                            loadDeliveryPointOptions(val.value)
                                                                                            );
                                                                                        }}
                                                                                        value={{ label: selectedLocation.label ? selectedLocation.label : "", value: selectedLocation.value ? selectedLocation.value : 0 }}
                                                                                    />
                                                                                    )}
                                                                            />
                                                                </div>
                                                            </div>                                                        
                                                            <div className="row form-group">
                                                                <label className="col-md-4 control-label required" style={{color:"white"}}>Select Locker Number : </label>
                                                                <div className="col-md-8">
                                                                    <Controller control={control}
                                                                                name="itemid"
                                                                                render={({ onChange })=>(
                                                                                <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                                                        options={deliveryPointData ? deliveryPointData : []}
                                                                                        onChange={(val) => { 
                                                                                            onChange((val.value, val.label),
                                                                                            setSelectedDeliveryPoint({ value: val.value, label: val.label })
                                                                                            );
                                                                                        }}
                                                                                        value={{ label: selectedDeliveryPoint.label ? selectedDeliveryPoint.label : "", value: selectedDeliveryPoint.value ? selectedDeliveryPoint.value : 0 }}
                                                                                    />
                                                                                    )}
                                                                            />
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
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label" style={{color:"white"}}>Locker Number : </label>
                                                <label className="col-md-8 control-label" style={{color:"white"}}>{editdata.deliverypoint} </label>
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
                                                            <button type="button" 
                                                            onClick={() => backToList("false")}
                                                            className="btn btn-info" data-toggle="tooltip" data-placement="Back" title="Close"><i className="fa fa-arrow-left"> </i> Back</button>
                                                        </li>
                                                        <li className="list-inline-item pull-right">
                                                            <button type="submit"
                                                                    className="btn btn-red" 
                                                                    style={{fontSize:"12px",color:"white",fontWeight:"bold"}}
                                                                    data-toggle="tooltip" 
                                                                    data-placement="top" title="Save" onClick={invoiceUpdateFn}>
                                                                    <i className="fa fa-map-marker-alt"></i> Set Location
                                                            </button>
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
                                        <div className="tab-content">
                                            <div className="tab-pane fade show active" id="home" style={{ marginTop: "0px" }}>
                                                <h2 className="text-center" style={{padding:"10px 10px 10px 15px"}}>Item List</h2>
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

export default LocationAssignView
