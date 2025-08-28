import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import { toast } from 'react-toastify';
import $ from "jquery";

function MonthlyTransactionSummary() {

  const globalValue = useContext(GlobalValue);
  const history = useHistory();


  const inputStyle = { width: "100%", height: "37px", border: "1px solid #ced4da", borderRadius: "0.25rem", color: "black" };
  const labelStyle = { marginTop: "7%" };

  const [payrollData, setPayrollData] = useState([]);
  const [selectedPayroll, setSelectedPayroll] = useState({ value: 0, label: "" });
  const [yearData, setYearData] = useState([]);
  const [selectedYear, setSelectedYear] = useState({ value: new Date().getFullYear(), label: new Date().getFullYear() });
  const [fromMonthData, setFromMonthData] = useState([]);
  const [selectedFromMonth, setSelectedFromMonth] = useState({ value: 0, label: "Select From Month" });
  const [toMonthData, setToMonthData] = useState([]);
  const [selectedToMonth, setSelectedToMonth] = useState({ value: 0, label: "Select To Month" });
  const [storeData,setStoreData]=useState([]);
  const [selectedStore, setSelectedStore] = useState({ value: 0, label: "Select Store"});
  const [transactionTypeData, setTransactionTypeData] = useState([]);
  const [selectedTransactionType, setSelectedTransactionType] = useState({ value: 0, label: "Select Transaction Type" });

  const [memberTypeData, setMemberTypeData] = useState([]);
  const [selectedMemberType, setSelectedMemberType] = useState({ label: "Select Member Type", value: -1 });
  
  const [memberShipNo, setMemberShipNo] = useState("");

  const resetForm = (e) => {
    e.preventDefault();
    setSelectedPayroll({ label: "", value: 0 });
    setSelectedYear({ value: new Date().getFullYear(), label: new Date().getFullYear() });
    setSelectedFromMonth({ value: 0, label: "Select From Month" });
    setSelectedToMonth({ value: 0, label: "Select To Month" });
    setSelectedTransactionType({ value: 0, label: "Select Transaction Type" });
    setSelectedStore({ value: 0, label: "Select Store" });
    setSelectedMemberType({ value: -1, label: "Select Member Type" });
    setMemberShipNo("");
  };


  useEffect(() => {
    let left =$(document).scrollLeft();
    let top =$(document).scrollTop(); 

        loadYearOptions();
        loadMonthOptions();
        loadPayrollOptions();
        setTransactionTypeData([{ value: 0, label: "Select Transaction Type" },{ value: 2, label: "Sales" },{ value: 3, label: "Sales Return" }]);
        setMemberTypeData([{ value: -1, label: "Select Member Type" },{ value: 0, label: "None Employee" },{ value: 1, label: "Employee" }]);
        loadStoreOptions();

    $(document).scrollLeft(left);
    $(document).scrollTop(top);
  }, []);

  const loadYearOptions = () => {
    instance.get(`common/getfsmdropdownyear`).then((res) => {
      res.data.res.push({ value: 0, label: "Select Year"});
        setYearData(res.data.res);});
};
const loadMonthOptions = () => {
    instance.post(`common/getfsmdropdownmonth`).then((res) => {
      var tmpMonth = res.data.res;
      res.data.res.push({ value: 0, label: "Select From Month"});
      tmpMonth.push({ value: 0, label: "Select To Month"});
        setFromMonthData(res.data.res);
        setToMonthData(tmpMonth);
      });
};
const loadPayrollOptions = () => {
    instance.post(`employee/getdropdownpayroll`).then((res) => {
        setPayrollData(res.data.res);});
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

  const { register, control } = useForm(
    {
      mode: "onTouched",
    }
  );


  const viewReport = () => {
    if(selectedYear.value>0){
      var Token = localStorage.getItem("token");
   

      var src = ReportBaseURL + "FairShopManagement/MonthlySummary/MonthlyTransactionSummaryReport.aspx?";
      src = src + "tkcnfrce=" + Token
        + "&payrollid=" + selectedPayroll.value
        + "&year=" + selectedYear.value
        + "&frommonth="+ selectedFromMonth.value 
        + "&tomonth="+ selectedToMonth.value 
        + "&storeid="+ selectedStore.value 
        + "&transactiontype="+ selectedTransactionType.value 
        + "&membertype="+ selectedMemberType.value 
        + "&membershipno=" + memberShipNo;

      //Create a dynamic iframe here and append this to div tag
      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    }
    else{
      toast.warning("Please select year before search !!");
    }
    };
  

  

  return (
    <>
      <ToastLoad />
      <div id="accordion">
        <div className="card">
          <div className="card-body">
            <div className="form-row">
              <div className="form-group col-md-3">                
                                          <div className="row">
                                            <div className="col-lg-5 text-right">
                                                <label className="control-label" style={labelStyle}>Select Payroll : </label>
                                            </div>
                                            <div className="col-lg-7">
                                            <Controller
                                                control={control}
                                                name="payrollid"
                                                render={({ onChange }) => (
                                                    <Select
                                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                        options={payrollData ? payrollData : []}
                                                        onChange={(val) => { onChange((val.value, val.label), 
                                                            setSelectedPayroll({ label: val.label, value: val.value}));
                                                           // loadGetPayroll(val);
                                                        }}
                                                        value={{ label: selectedPayroll.label ? selectedPayroll.label : "", value: selectedPayroll.value ? selectedPayroll.value : ""}}
                                                        />
                                                )}
                                            />
                                            </div>
                                        </div>
                                      </div>
              
                                      <div className="form-group col-md-3">
                                        <div className="row">
                                            <div className="col-lg-5 text-right">
                                                <label className="control-label required" style={labelStyle}>Select Year : </label>
                                            </div>
                                            <div className="col-lg-7">
                                            <Controller
                                                control={control}
                                                name="yearid"
                                                render={({ onChange }) => (
                                                    <Select
                                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                        options={yearData ? yearData : []}
                                                        onChange={(val) => { onChange((val.label,val.value), 
                                                            setSelectedYear({value:val.value,label:val.label}));
                                                           // loadGetPayroll(val);
                                                        }}
                                                        value={{ label:selectedYear.label, value: selectedYear.value}}
                                                        />
                                                )}
                                            />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group col-md-3">
                                        <div className="row">
                                            <div className="col-lg-5 text-right">
                                                <label className="control-label" style={labelStyle}>Select From Month : </label>
                                            </div>
                                            <div className="col-lg-7">
                                            <Controller
                                                control={control}
                                                name="frommonthid"
                                                render={({ onChange }) => (
                                                    <Select
                                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                        options={fromMonthData ? fromMonthData : []}
                                                        onChange={(val) => { onChange((val.label,val.value), 
                                                            setSelectedFromMonth({value:val.value,label:val.label}));
                                                           // loadGetPayroll(val);
                                                        }}
                                                        value={{ label:selectedFromMonth.label, value: selectedFromMonth.value}}
                                                        />
                                                )}
                                            />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group col-md-3">
                                        <div className="row">
                                            <div className="col-lg-5 text-right">
                                                <label className="control-label" style={labelStyle}>Select To Month : </label>
                                            </div>
                                            <div className="col-lg-7">
                                            <Controller
                                                control={control}
                                                name="tomonthid"
                                                render={({ onChange }) => (
                                                    <Select
                                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                        options={toMonthData ? toMonthData : []}
                                                        onChange={(val) => { onChange((val.label,val.value), 
                                                            setSelectedToMonth({value:val.value,label:val.label}));
                                                           // loadGetPayroll(val);
                                                        }}
                                                        value={{ label:selectedToMonth.label, value: selectedToMonth.value}}
                                                        />
                                                )}
                                            />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group col-md-3">
                                      <div className="row">
                                        <div className="col-lg-5 text-right">
                                          <label className="control-label" style={labelStyle}>Transaction Type:</label>
                                        </div>
                                        <div className="col-lg-7">
                                          <Controller
                                            control={control}
                                            name="transactionid"
                                            render={({ onChange }) => (
                                              <Select
                                              styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                              options={transactionTypeData}
                                              onChange={(e) => { onChange((e.value, e.label), setSelectedTransactionType({ label: e.label, value: e.value})); }}
                                              value={{ label: selectedTransactionType.label ? selectedTransactionType.label : "", value: selectedTransactionType.value ? selectedTransactionType.value : 0}}
                                              />
                                          )}
                                          />
                                        </div>
                                      </div>
                                    </div>

                                    <div className="form-group col-md-3">
                                      <div className="row">
                                        <div className="col-lg-5 text-right">
                                          <label className="control-label" style={labelStyle}>Store:</label>
                                        </div>
                                        <div className="col-lg-7">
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
                                    <div className="form-group col-md-3">
                                      <div className="row">
                                        <div className="col-lg-5 text-right">
                                          <label className="control-label" style={labelStyle}>Member Type:</label>
                                        </div>
                                        <div className="col-lg-7">
                                          <Controller
                                            control={control}
                                            name="storeid"
                                            render={({ onChange }) => (
                                              <Select
                                              styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                                              options={memberTypeData}
                                              onChange={(e) => { onChange((e.value, e.label), setSelectedMemberType({ label: e.label, value: e.value})); }}
                                              value={{ label: selectedMemberType.label ? selectedMemberType.label : "", value: selectedMemberType.value ? selectedMemberType.value : 0}}                      
                                              />
                                            )}
                                          />
                                        </div>
                                      </div>
                                    </div>
                                    <div className="form-group col-md-3">
                                        <div className="row">
                                            <div className="col-lg-5 text-right">
                                                <label className="control-label" style={labelStyle}>Membership no : </label>
                                            </div>
                                            <div className="col-lg-7">
                                                <input type="text" style={inputStyle} onChange={(e) => { setMemberShipNo(e.target.value);}} value={memberShipNo} />
                                            </div>
                                        </div>
                                    </div> 
              
              
              <div className="col-md-12" style={{ borderTop: "1px solid #52705ed6", paddingTop: "15px" }}>
                <div className="text-center">
                  <ul className="list-inline m-0">
                    <li className="list-inline-item">
                      <button
                        type="submit"
                        onClick={viewReport}
                        class="btn btn-primary"
                        data-placement="top"
                        title="View"
                        data-toggle="collapse"
                        data-target="#collapseOne"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <i class="fa fa-search"></i>View
                      </button>
                    </li>
                    <li className="list-inline-item">
                      <button
                        type="reset"
                        onClick={resetForm}
                        className="btn btn-danger"
                        data-toggle="tooltip"
                        data-placement="Reset"
                        title="Reset"
                      >
                        <i className="fa fa-repeat"> </i> Reset
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MonthlyTransactionSummary;
