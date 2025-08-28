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

function MonthlyBillApproval() {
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
  const [fromdate, setFromDate] = useState( moment().subtract(365, 'days').format('YYYY-MM-DD') );
  
  const [toDate, setToDate] = useState(moment().format('YYYY-MM-DD'));
  const [dailyBillList, setDailyBillList] = useState([]); 
  const [checkAll, setCheckAll] = useState(false);

useEffect(() => {
    let left =$(document).scrollLeft();
    let top =$(document).scrollTop(); 
    loadStoreOptions();
    loadTiffinGuestMember();
    GetDailyBillData();
    $(document).scrollLeft(left);
    $(document).scrollTop(top);
   
}, []);

const handleCheckAll = () => {
    const newApprovalState = !checkAll ? 1 : 0;
    dailyBillList.forEach(item => (item.approval = newApprovalState));
    setCheckAll(!checkAll);
  };
  const handleCheckboxChange = (index) => {
    // Update the `approval` field for the specific item
    setDailyBillList((prevList) =>
      prevList.map((item, idx) =>
        idx === index
          ? { ...item, approval: item.approval === 1 ? 0 : 1 } // Toggle approval
          : item
      )
    );
  };
  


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
      setFromDate(moment().subtract(365, 'days').format('YYYY-MM-DD') );
      setToDate(moment(new Date()).format('YYYY-MM-DD'));
    }

const { register, control, handleSubmit, errors, reset, getValues } = useForm({
        mode: "onTouched",
      //  resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
});
  

  const GetDailyBillData = (x) => {
    instance.get( `FSM_Transaction/GetDailyBillData?StoreId=${ selectedStore.value}&Fromdate=${fromdate}&Todate=${toDate}&MemberId=${selectedTiffinGuestMember.value}&userid=${globalValue.userid}&Approval=0` ) 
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

const SaveApproved = () => {

    const selectedIds = dailyBillList
      .filter((item) => item.approval === 1) 
      .map((item) => item.id) 
      .join(",");         

        if(selectedIds){
            instance.post( `FSM_Transaction/PostBulkBillApproval/${globalValue.userid}/${selectedIds}` )  
            .then((res) => {
                console.log(res); 
                if(parseInt(res.data.resultID)>0){
                    toast.success("Save Successfully", { autoClose: 3000,});
                    GetDailyBillData(); 
                }else{
                    //toast.error("Save Failed", { autoClose: 3000,});
                }
            });
        }else{
            toast.error("Must Select atleast one bill.", { autoClose: 3000,});
        }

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
                                <table className="table" style={{ margin: "auto"  , background:"white", borderCollapse:"collapse"} }>
                                <thead style={{position:"sticky", top:"-0.5px"}}>
                                <tr style={{ fontSize: "14px", background: "rgb(60, 141, 188)", color:"white", fontWeight: "bold" }}>
                                <th style={{fontSize:"14px",  fontWeight:"bold", textAlign:"center"}}>Bill Date</th>
                                <th style={{ fontSize: "14px", fontWeight: "bold" }}>
                                    <input
                                        type="checkbox"
                                        checked={checkAll}
                                        onChange={handleCheckAll}
                                        style={{ marginRight: "5px" }}
                                        id="checkAll"
                                    />
                                    <label htmlFor="checkAll" style={{ cursor: "pointer" }}>
                                        Check All
                                    </label>
                                    </th>
                                <th style={{fontSize:"14px",  fontWeight:"bold"}}>#</th>
                             
                                <th style={{fontSize:"14px",  fontWeight:"bold"}}>Store Name</th>
                                <th style={{fontSize:"14px",  fontWeight:"bold"}}>Member Name</th>
                                <th style={{fontSize:"14px",  fontWeight:"bold"}}>Voucher No</th>
                             
                                <th style={{fontSize:"14px",  fontWeight:"bold", textAlign:"right"}}>Sales</th>
                                <th style={{fontSize:"14px",  fontWeight:"bold", textAlign:"right"}}>Sales Return</th>
                                <th style={{fontSize:"14px",  fontWeight:"bold", textAlign:"right"}}>Balance (Bill)</th>
                                <th style={{fontSize:"14px",  fontWeight:"bold", textAlign:"right"}}>Created On</th>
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
                                                    <td style={{ fontSize: "12px", fontWeight: "bold" }}>
                                                    <input
                                                    type="checkbox"
                                                    style={{ cursor: "pointer" }}
                                                    id={`rowCheckbox-${index}`}
                                                    checked={item.approval === 1}
                                                    onChange={() => handleCheckboxChange(index)}
                                                />
                                                    </td>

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
                                                    <td colSpan="6" style={{ textAlign: "center" ,  fontSize: "13px",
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
                                                    <td colSpan="2"></td>
                                                </tr>
                                            );
                                        }
                                    });

                                    return rows;
                                })()}
                            </tbody>



                               <tfoot style={{position:"sticky", bottom:"-0.5px"}}>
                            <tr style={{background:"#ccc"}}>
                            <td colSpan="7" style={{ textAlign: "right", fontWeight: "bold", fontSize: "15px" }}>
                       
                            </td>
                            <td colSpan="2"   style={{ textAlign: "left", fontWeight: "bold", fontSize: "15px" }}>
                            Total Bill: {dailyBillList.length} <br />
                            Selected Bill: {dailyBillList.filter((item) => item.approval === 1).length} <br />
                            Selected Amount:{" "}
                            {dailyBillList
                                .filter((item) => item.approval === 1)
                                .reduce((sum, item) => sum + item.balance, 0)
                                .toFixed(2)}
                            </td>

                            <td colSpan="2" style={{textAlign:"left"}}> 
                                <button onClick={SaveApproved} className="btn btn-primary">
                                Save Selected Bill
                                </button>
                            </td>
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
export default MonthlyBillApproval;  