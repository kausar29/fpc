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
import ReportBaseURL from "src/axios/ReportUrl";
import $ from "jquery";

function MonthlyBill() {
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
  const [fromdate, setFromDate] = useState(moment().startOf('month').format('YYYY-MM-DD'));
  const [toDate, setToDate] = useState(moment().format('YYYY-MM-DD'));
  const [dailyBillList, setDailyBillList] = useState([]); 

useEffect(() => {
    let left =$(document).scrollLeft();
    let top =$(document).scrollTop(); 
    loadStoreOptions();
    loadTiffinGuestMember();
    GetDailyBillData();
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

    function resetForm(e) {
    
      setSelectedStore({ value: 0, label: ""});
      setSelectedTiffinGuestMember({ value: 0, label: ""});
      setFromDate(moment().startOf('month').format('YYYY-MM-DD'));
      setToDate(moment(new Date()).format('YYYY-MM-DD'));
    }

const { register, control, handleSubmit, errors, reset, getValues } = useForm({
        mode: "onTouched",
      //  resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
});
  
//   const viewReport = () => {
//       console.log('fromdate', fromdate); 
//       console.log('toDate', toDate); 
//       console.log('GuestMember.', selectedTiffinGuestMember.value); 
//       console.log('selectedStore',  selectedStore.value); 

//     if (fromdate && toDate) {
//       var Token = localStorage.getItem("token");
//       var src = ReportBaseURL + "FairShopManagement/MonthlyBill/MonthlyBill.aspx?"; 
//       src =
//         src +
//         "tkcnfrce=" +
//         Token +
//         "&fromDate=" +
//         fromdate +
//         "&todate=" +
//         toDate +
//         "&membershipid=" +
//         selectedTiffinGuestMember.value +
//         "&storeid=" +
//         selectedStore.value;
//         //Create a dynamic iframe here and append this to div tag  
//       var iframe =
//         '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
//         src +
//         '" allowfullscreen></iframe>';
//       window.open(src, "_blank");
//       window.focus();
//     } else {
//       toast.error("Please Select All Required Fields..!!!");
//     }
//   };

  const GetDailyBillData = (x) => {
    instance.get( `FSM_Transaction/GetDailyBillData?StoreId=${ selectedStore.value}&Fromdate=${fromdate}&Todate=${toDate}&MemberId=${selectedTiffinGuestMember.value}&userid=${globalValue.userid}` ) 
    .then((res) => {
      console.log('GetDailyBillData',res.data);
      setDailyBillList(res.data);   
    });
  };

  const viewAllReport = () => {
    viewReport(0,fromdate,toDate,selectedTiffinGuestMember.value, selectedStore.value ); 
  }

  const viewReport = (id,fromdate,toDate,memberId , storeid  ) => {


    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "FairShopManagement/DailyBill/DailyBill.aspx?"; 
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&fromDate=" +
      fromdate +
      "&todate=" +
      toDate +
      "&ledgerId=" + 
      id +  
      "&memberId=" +
      memberId + 
      "&storeid=" +
       storeid;
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();

};


    return (
        <div>
            <ToastLoad />
            <div id="accordion">
                    <div className="card-body" style={{padding:"0px"}}>
                        <div className="row">
                          <div className="form-group col-md-3">
                          </div>
                            <div className="form-group col-md-6" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px", paddingBottom: "2px" }}>
                                <div className="row" >
                                    <div className="form-group col-md-6" style={{marginBottom:"0px"}}>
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
                                    <div className="form-group col-md-6" style={{marginBottom:"0px"}}>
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
                                  
                                </div>
                                <div className="row">
                                    <div className="form-group col-md-6" style={{marginBottom:"0px"}}>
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
                    
                                    <div className="form-group col-md-6" style={{marginBottom:"0px"}}>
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
                                            
                                                <li className="list-inline-item pull-right">
                                                        <button  onClick={GetDailyBillData} type="button" className="btn btn-success" data-toggle="tooltip" data-placement="top" title="Save" ><i className="fa fa-search"></i> Search</button>
                                                    </li>
                                                    <li className="list-inline-item pull-right">
                                                        <button  onClick={viewAllReport} type="button" className="btn btn-info" data-toggle="tooltip" data-placement="top" title="Save" ><i className="fa fa-search"></i> View Report</button>
                                                    </li>
                                                    <li className="list-inline-item pull-right">
                                                        <button type="reset" onClick={resetForm} className="btn btn-danger" data-toggle="tooltip" data-placement="Reset" title="Reset" ><i className="fa fa-repeat"> </i> Clear</button>
                                                    </li>
                                                
                                                    
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="form-group col-md-3">
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-12">
                                <div style={{maxHeight:"calc(100vh - 310px)", overflow:"auto" }}>
                                <table className="table table-hover" style={{ margin: "auto"  , background:"white", borderCollapse:"collapse"} }>
                                <thead style={{position:"sticky", top:"-0.5px"}}>
                                <tr style={{ fontSize: "14px", background: "rgb(60, 141, 188)", color:"white", fontWeight: "bold" }}>
                                <th style={{fontSize:"14px",  fontWeight:"bold", textAlign:"center"}}>Bill Date</th>
                                <th style={{fontSize:"14px",  fontWeight:"bold"}}>#</th>
                             
                                <th style={{fontSize:"14px",  fontWeight:"bold"}}>Store Name</th>
                                <th style={{fontSize:"14px",  fontWeight:"bold"}}>Member Name</th>
                                <th style={{fontSize:"14px",  fontWeight:"bold"}}>Voucher No</th>
                             
                                <th style={{fontSize:"14px",  fontWeight:"bold", textAlign:"right"}}>Sales</th>
                                <th style={{fontSize:"14px",  fontWeight:"bold", textAlign:"right"}}>Sales Return</th>
                                <th style={{fontSize:"14px",  fontWeight:"bold", textAlign:"right"}}>Balance (Bill)</th>
                                <th style={{fontSize:"14px",  fontWeight:"bold", textAlign:"right"}}>Created On</th>
                                <th style={{fontSize:"14px",  fontWeight:"bold", textAlign:"right"}}>Status</th>
                                <th style={{fontSize:"14px",  fontWeight:"bold", textAlign:"center"}}>Action</th>
                                </tr>
                                </thead>
                                <tbody style={{ marginTop: "4px" }}>
                                {(() => {
                                    let groupIndex = 0; // Counter for the row number within a group
                                    let currentGroupSales = 0; // Tracks the total sales for the current group
                                    let currentGroupSalesReturn = 0; // Tracks the total sales return for the current group
                                    let currentGroupBalance = 0; // Tracks the total balance for the current group

                                    const rows = [];

                                    dailyBillList.forEach((item, index) => {
                                        // Check if this is the first occurrence of the current strTransactionDate
                                        const isFirstOccurrence =
                                            index === 0 || item.strTransactionDate !== dailyBillList[index - 1].strTransactionDate;

                                        // Check if this is the last row of the current group
                                        const isLastOccurrence =
                                            index === dailyBillList.length - 1 ||
                                            item.strTransactionDate !== dailyBillList[index + 1].strTransactionDate;

                                        // Reset counters for a new group
                                        if (isFirstOccurrence) {
                                            groupIndex = 0; // Reset the group index counter
                                            currentGroupSales = 0; // Reset sales total
                                            currentGroupSalesReturn = 0; // Reset sales return total
                                            currentGroupBalance = 0; // Reset balance total
                                        }

                                        groupIndex++; // Increment the group index

                                        // Add to group totals
                                        currentGroupSales += item.sales || 0;
                                        currentGroupSalesReturn += item.salesReturn || 0;
                                        currentGroupBalance += item.balance || 0;

                                        // Calculate rowspan for the current strTransactionDate
                                        const rowspan = dailyBillList.filter(
                                            (bill) => bill.strTransactionDate === item.strTransactionDate
                                        ).length;

                                        // Add the row for the current item
                                        rows.push(
                                            <tr key={`row-${index}`} style={{ cursor: "pointer" }}>
                                                {isFirstOccurrence && (
                                                    <td
                                                        style={{
                                                            fontSize: "12px",
                                                            fontWeight: "bold",
                                                            verticalAlign: "middle",
                                                            textAlign: "center",
                                                        }}
                                                        rowSpan={rowspan}
                                                    >
                                                        {item.strTransactionDate}
                                                    </td>
                                                )}
                                                <td style={{ fontSize: "12px", fontWeight: "bold" }}>#{groupIndex}</td>
                                                <td style={{ fontSize: "12px", textAlign: "left" }}>{item.shortName}</td>
                                                <td style={{ fontSize: "12px", fontWeight: "bold" }}>{item.memberName}</td>
                                                <td style={{ fontSize: "12px" }}>{item.voucherNo}</td>
                                                <td
                                                    style={{
                                                        fontSize: "12px",
                                                        color: "black",
                                                        textAlign: "right",
                                                        fontWeight: "bold",
                                                    }}
                                                >
                                                    {item.sales}
                                                </td>
                                                <td
                                                    style={{
                                                        fontSize: "12px",
                                                        color: "black",
                                                        textAlign: "right",
                                                        fontWeight: "bold",
                                                    }}
                                                >
                                                    {item.salesReturn}
                                                </td>
                                                <td
                                                    style={{
                                                        fontSize: "12px",
                                                        fontWeight: "bold",
                                                        textAlign: "right",
                                                    }}
                                                >
                                                    {item.balance}
                                                </td>
                                                <td style={{ fontSize: "12px", textAlign: "right" }}>{item.strCreatedOn}</td>
                                                <td
                                                    style={{
                                                        fontWeight: "bold",
                                                        fontSize: "12px",
                                                        textAlign: "center",
                                                        backgroundColor: item.approval === 1 ? "#0df72a2e" : "#ffff002e"
                                                        // Ensure text contrast
                                                    }}
                                                    >
                                                    {item.approval === 1 ? "Approved" : "Waiting Approval"}
                                                    </td>


                                                <th
                                                    style={{
                                                        fontSize: "14px",
                                                        fontWeight: "bold",
                                                        textAlign: "right",
                                                    }}
                                                >
                                                    <button
                                                        onClick={() => viewReport(item.id, "", "", 0, 0)}
                                                        className="btn-info"
                                                        style={{
                                                            fontSize: "14px",
                                                            fontWeight: "bold",
                                                            color: "#fff",
                                                            background: "#007bff",
                                                            border: "none",
                                                            borderRadius: "4px",
                                                            padding: "5px 10px",
                                                            cursor: "pointer",
                                                        }}
                                                    >
                                                        View Report
                                                    </button>
                                                </th>
                                            </tr>
                                        );

                                        // Add a subtotal row for the group at the end of the group
                                        if (isLastOccurrence) {
                                            rows.push(
                                                <tr
                                                    key={`subtotal-${item.strTransactionDate}`}
                                                    style={{ backgroundColor: "rgb(241 247 255)", fontWeight: "bold" }}
                                                >
                                                    <td colSpan="5" style={{ textAlign: "center" ,  fontSize: "13px",
                                                            textAlign: "right",
                                                            fontWeight: "bold" }}>
                                                       {item.strTransactionDate},  Sub Total
                                                    </td>
                                                 
                                                    <td
                                                        style={{
                                                            fontSize: "12px",
                                                            textAlign: "right",
                                                            fontWeight: "bold",
                                                        }}
                                                    >
                                                        {currentGroupSales}
                                                    </td>
                                                    <td
                                                        style={{
                                                            fontSize: "12px",
                                                            textAlign: "right",
                                                            fontWeight: "bold",
                                                        }}
                                                    >
                                                        {currentGroupSalesReturn}
                                                    </td>
                                                    <td
                                                        style={{
                                                            fontSize: "12px",
                                                            textAlign: "right",
                                                            fontWeight: "bold",
                                                        }}
                                                    >
                                                        {currentGroupBalance}
                                                    </td>
                                                    <td colSpan="3"></td>
                                                </tr>
                                            );
                                        }
                                    });

                                    return rows;
                                })()}
                            </tbody>



                               <tfoot style={{position:"sticky", bottom:"-0.5px"}}>
                            <tr style={{background:"#ccc"}}>
                            <td colSpan="5" style={{ textAlign: "right", fontWeight: "bold", fontSize: "15px" }}>
                                Totals:
                            </td>
                            <td
                                style={{
                                fontSize: "13px",
                               
                                textAlign: "right",
                                fontWeight: "bold",
                                }}
                            >
                                {dailyBillList.reduce((total, item) => total + item.sales, 0).toFixed(2)}
                            </td>
                            <td
                                style={{
                                fontSize: "13px",
                               
                                textAlign: "right",
                                fontWeight: "bold",
                                }}
                            >
                                {dailyBillList.reduce((total, item) => total + item.salesReturn, 0).toFixed(2)}
                            </td>
                            <td
                                style={{
                                fontSize: "13px",
                                fontWeight: "bold",
                                textAlign: "right",
                                }}
                            >
                                {dailyBillList.reduce((total, item) => total + item.balance, 0).toFixed(2)}
                            </td>
                            <td colSpan="3"></td>
                            </tr>
                            </tfoot>
                                </table>
                                </div>
                            </div>
                        </div>
                    </div>
            </div>
        </div>
    )
}
export default MonthlyBill; 