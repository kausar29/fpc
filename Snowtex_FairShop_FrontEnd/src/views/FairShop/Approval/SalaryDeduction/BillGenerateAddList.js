import React, { useState, useEffect, useContext,useRef } from "react";
import Grid from "@material-ui/core/Grid";
import { useForm, Controller } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import moment from "moment";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";


import $ from "jquery";

//require("../FairShop/styles.css");



function BillGenerateAddList() {
    const history = useHistory();
    const nodeRef = useRef(null);
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da',textAlign:"right", borderRadius: "0.25rem", borderRadius: "0.25rem" };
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
  // by new 
  const [storeData,setStoreData]=useState([]);
  const [selectedStore, setSelectedStore] = useState({ value: 0, label: ""});
  const [tiffinGuestMemberData,setTiffinGuestMemberData]=useState([]); 
  const [selectedTiffinGuestMember, setSelectedTiffinGuestMember] = useState({ value: 0, label: ""}); 
  const [fromdate, setFromDate] = useState(moment(new Date()).format('YYYY-MM-DD'));
  const [toDate, setToDate] = useState(moment(new Date()).format('YYYY-MM-DD'));

  const [billData,setBillData]=useState([]); 
  const [selectAll, setSelectAll] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

useEffect(() => {
    let left =$(document).scrollLeft();
    let top =$(document).scrollTop(); 
    loadStoreOptions();
    loadTiffinGuestMember();
    $(document).scrollLeft(left);
    $(document).scrollTop(top);
}, []);
// add new 
const handelCloseDateChange = (e) => {
    debugger;
    if (fromdate==null ||(fromdate > e.target.value))
     {
      toast.warning("From Date cannot be grater then To Date");
      setToDate("");
    } else {
      debugger;
      setToDate(e.target.value);
    }
  };
  const loadStoreOptions = () => {
    //debugger
     instance
      .post(`common/getdropdownpermitcalltype/fsm_permit_store/${globalValue.userid}/1`)
      .then((res) => {
        setStoreData(res.data.res);
       // console.log(res.data.res);
      });
  };

  const loadTiffinGuestMember = () => { 
    //debugger
     instance
      .post(`common/GetDropDownFSMMtiffinGuestMember`)
      .then((res) => {
        setTiffinGuestMemberData(res.data.res); 
       // console.log(res.data.res);
      });
  };


    const columns = [       
        {
          name: "Month",
          selector: "month",
          center:true,
          sortable: true,
          style:{backgroundColor:"#64c785",color:"#fff",fontWeight:"bold"}
        },
        {
          name: "Opening status",
          center:true,
          selector: "openingstatus",
          sortable: true,
        },
        {
          name: "Behaviour",
          center:true,
          selector: "behaviour",
          style:{backgroundColor:"#64c785",color:"#fff",fontWeight:"bold"},
          sortable: true,
        },
        {
          name: "deduct status",
          center:true,
          selector:"deductstatus",
          sortable: true,
        },
        {
          name: "Balance",
          right:true,
          selector: "balance",
          style:{backgroundColor:"#98e198",color:"#fff",fontWeight:"bold"},
          sortable: true,
        }
  ];  


    function resetForm(e) {
      setBillData([]); 
      setSelectedStore({ value: 0, label: ""});
      setSelectedTiffinGuestMember({ value: 0, label: ""});
      setFromDate(moment(new Date()).format('YYYY-MM-DD'));
      setToDate(moment(new Date()).format('YYYY-MM-DD'));
    }

const { register, control, handleSubmit, errors, reset, getValues } = useForm({
        mode: "onTouched",
      //  resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
});
  
const handleSearch = () => {
    instance
    .get(`FSM_Transaction/GetBillGenerateData?StoreId=${selectedStore.value}&Fromdate=${fromdate}&Todate=${toDate}&MemberId=${selectedTiffinGuestMember.value}`)
    .then((res) => {
 
        setBillData(res.data);   
      console.log('setbillData',res.data);
    });
  }

  const toggleSelectAll = () => {
    const updatedData = billData.map((item) => ({
      ...item,
      isSelect: !selectAll,
    }));
    setBillData(updatedData); 
    setSelectAll(!selectAll);
  };

  const toggleSelectRow = (id) => {
    const updatedData = billData.map((item) =>
      item.id === id ? { ...item, isSelect: !item.isSelect } : item
    );
    setBillData(updatedData);

    // Check if all rows are selected after toggling
    const allSelected = updatedData.every((item) => item.isSelect);
    setSelectAll(allSelected);
  };

  const calculateSelectedTotal = () => {
    return billData
      .filter((item) => item.isSelect) 
      .reduce((total, item) => total + item.amount, 0);
  }; 
  const calculateSelectedCount = () => {
    return billData.filter((item) => item.isSelect).length; // Count selected items
  };

  const handleSave = () => {
    const selectedItems = billData
    .filter((item) => item.isSelect) 
    .map((item) => ({
      Id: item.id,
      Amount: item.amount, 
    }));

    //console.log('selectedItems: ',selectedItems);  

    if(selectedItems.length>0){
      setIsLoading(true); 
      instance
      .post(
        `FSM_Transaction/PostBillGenerate/${globalValue.userid}/${selectedStore.value}/${selectedTiffinGuestMember.value}`,
        selectedItems
      )
      .then((res) => {
        console.log(res.data.result);
        toast.success(res.data.result, { autoClose: 3000,});
        setBillData([]);
      })
      .catch((error) => {
        console.error(error);
        toast.error('Something went wrong!');
      })
      .finally(() => {
        setIsLoading(false); // Stop the loader
      });
    }else{
         toast.error('Please Select Transaction From List!!'); 
    }
  
  };
  
   

    return (
        <div>
            <ToastLoad />
            <div id="accordion">
                    <div className="card-body">
                        <div className="row">
                            <div className="form-group col-md-3">
                                <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px", paddingBottom: "2px" }}>
                                    <div className="form-group col-md-12" style={{marginBottom:"0px"}}>
                                        <div className="row form-group">
                                            <label className="col-md-4 control-label required" style={{color:"white",paddingTop:"10px"}}>Select Store : </label>
                                            <div className="col-md-8">
                                                <Controller
                                                    control={control}
                                                    name="storeid"
                                                    render={({ onChange }) => (
                                                    <Select
                                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                                                    options={storeData}
                                                    onChange={(e) => { onChange((e.value, e.label), setSelectedStore({ label: e.label, value: e.value})); }}
                                                    value={{ label: selectedStore.label ? selectedStore.label : "", value: selectedStore.value ? selectedStore.value : 0}}                      
                                                    />
                                                    )}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group col-md-12" style={{marginBottom:"0px"}}>
                                        <div className="row form-group">
                                            <label className="col-md-4 control-label" style={{color:"white",paddingTop:"10px"}}>Select Member : </label>
                                            <div className="col-md-8">
                                                <Controller
                                                    control={control}
                                                    name="storeid"
                                                    render={({ onChange }) => (
                                                    <Select
                                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                                                    options={tiffinGuestMemberData}
                                                    onChange={(e) => { onChange((e.value, e.label), setSelectedTiffinGuestMember({ label: e.label, value: e.value})); }}
                                                    value={{ label: selectedTiffinGuestMember.label ? selectedTiffinGuestMember.label : "", value: selectedTiffinGuestMember.value ? selectedTiffinGuestMember.value : 0}}                      
                                                    />
                                                    )}
                                                />
                                            </div>
                                        </div>
                                    </div>
                       
                                    <div className="form-group col-md-12" style={{marginBottom:"0px"}}>
                                        <div className="row form-group">
                                            <label className="col-md-4 control-label required" style={{color:"white"}}>From Date : </label>
                                            <div className="col-md-8">
                                            <input
                                                type="date"
                                                style={inputStyle}
                                                name="fromdate"
                                                id="fromdate"
                                                value={fromdate}
                                                onChange={(e) => {
                                                    setFromDate(e.target.value);
                                                }}
                                                ref={register}
                                                />

                                            </div>
                                        </div>
                                    </div>
                    
                                    <div className="form-group col-md-12" style={{marginBottom:"0px"}}>
                                        <div className="row form-group">
                                            <label className="col-md-4 control-label required" style={{color:"white"}}>To Date : </label>
                                            <div className="col-md-8">
                                                <input
                                                type="date"
                                                style={inputStyle}
                                                name="toDate"
                                                id="toDate"
                                                value={toDate}
                                                onChange={handelCloseDateChange}
                                                ref={register}
                                                />


                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group col-md-12" style={{marginBottom:"0px"}}>
                                        <div className="row form-group">
                                            <div className="col-md-12"> 
                                                <ul className="list-inline m-0">
                                                    <li className="list-inline-item pull-left">
                                                        <button type="reset" onClick={resetForm} className="btn btn-danger" data-toggle="tooltip" data-placement="Reset" title="Reset" ><i className="fa fa-repeat"> </i> Clear</button>
                                                    </li>
                                                    <li className="list-inline-item pull-right">
                                                    {/* onClick={addBalanceFn} */}
                                                        <button  onClick={handleSearch} type="button" className="btn btn-success" data-toggle="tooltip" data-placement="top" title="Save" ><i className="fa fa-search"></i> Search</button>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group col-md-9">
                                <div className="form-group col-md-12">
                                    <div className="tab-content">
                                        <div className="tab-pane fade show active" id="home" style={{ marginTop: "0px"}} >
                                   
                                            <div style={{display:"flex" , backgroundColor:"rgb(0, 104, 128)",
                                                                    padding:"5px 10px 5px 15px",
                                                                    color:"#fff",fontWeight:"bold",
                                                                    fontSize:"16px", width:"100%"}}>
                                                                 <div style={{width:"100px"}}>
                                                                 <input
                                                                    type="checkbox"
                                                                    checked={selectAll}
                                                                    onChange={toggleSelectAll} />  Check All
                                                                 </div>
                                                                 <div  style={{width:"calc(100% - 100px)", }}>
                                                                 <h4 className="text-center" style={{color:"white"}}> Monthly Bill Generate</h4>
                                                                 </div>
                                                                    
                                                                    
                                            </div>
                                        
                                               <div style={{ marginTop: "0px" , overflow:"auto", maxHeight:"calc(100vh - 290px)"}}>
                                               <table className="table table-striped table-bordered" style={{ fontSize: "12px" }}>
                                                    <thead style={{background:"rgb(175 173 249)"}}>
                                                                <tr>
                                                                <th style={{ width: "40px", fontWeight: "bold" , fontSize: "12px" }}>
                                                                {/* Empty header */}
                                                                </th>
                                                                <th style={{ width: "70px", fontWeight: "bold" ,  fontSize: "12px"}}>#</th>
                                                                <th style={{ fontWeight: "bold" ,  fontSize: "12px"}}>Member Name</th>
                                                                <th style={{ fontWeight: "bold" ,  fontSize: "12px"}}>Store Name</th>
                                                                <th style={{ fontWeight: "bold" ,  fontSize: "12px"}}>Transaction  Date</th>
                                                                <th style={{ fontWeight: "bold" ,  fontSize: "12px"}}>Transaction Type</th>
                                                                <th style={{ fontWeight: "bold" ,  fontSize: "12px"}}>Amount</th>
                                                            
                                                                </tr>
                                                    </thead>
                                                    <tbody>
                                                        {billData ? (
                                                        billData.map((item, index) => (
                                                        <tr key={item.id}>
                                                        <td style={{   fontSize: "12px"}}>
                                                        <input
                                                        type="checkbox"
                                                        checked={item.isSelect}
                                                        onChange={() => toggleSelectRow(item.id)}
                                                        />
                                                        </td>
                                                        <td style={{   fontSize: "12px"}}>{index + 1}</td>
                                                        <td style={{   fontSize: "12px"}}>{item.memberName}</td>
                                                        <td style={{   fontSize: "12px"}}>{item.storeName}</td>
                                                        <td style={{   fontSize: "12px"}}>{new Date(item.transactionDate).toLocaleDateString()}</td>
                                                        <td style={{   fontSize: "12px"}}>{item.transactionTypeName}</td>
                                                        <td style={{   fontSize: "12px"}}>{item.amount.toFixed(2)}</td>

                                                        </tr>
                                                        ))

                                                        ):(
                                                        <LoaderBar />

                                                        )}

                                                    </tbody>
                                                    </table>
                                                    {isLoading && <LoaderBar />}
                                               </div>
                                            <div style={{display:"flex", color:"black" , background:"#ccc", padding:"8px", width:"100%"}}>
                                                <div style={{ width:"50%" , fontSize:"13px", fontWeight:"bold"}}>
                                                    Total Item: {billData.length} <br></br>
                                                Total Selected : {calculateSelectedCount()}  <br></br>
                                                Total Amount : {calculateSelectedTotal().toFixed(2)}
                                                </div>
                                                <div style={{ width:"50%"}}>
                                                <button  onClick={handleSave} type="button" className="btn btn-primary pull-right" data-toggle="tooltip" data-placement="top" title="Save" ><i className="fa fa-file"></i> Create Bill</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
            </div >
        </div >
    )
}
 
export default BillGenerateAddList;