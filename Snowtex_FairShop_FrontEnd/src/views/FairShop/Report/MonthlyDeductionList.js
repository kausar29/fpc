import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import moment from "moment";
         
import makeAnimated from "react-select/animated";
import {BulkDataToStringFn} from "src/CommonFunction"; 
import $ from "jquery";

function MonthlyDeductionList() { 
  const animatedComponents = makeAnimated();
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const [payrollData, setPayrollData] = useState([]);
  const [selectedPayroll, setSelectedPayroll] = useState({ value: 0, label: ""});
  const [yearData, setYearData] = useState([]);
  const [selectedYear, setSelectedYear] = useState({ value: 0, label: 'Select Year'});
  const [monthData, setMonthData] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState({ value: 0, label: 'Select Month'});
  const [memberShipNo, setMemberShipNo] = useState('');
  const [enddate, setEndDate] = useState(moment(new Date()).format('YYYY-MM-DD'));
  const [endtime, setEndTime] = useState('');

  const inputStyle = { width: "100%",  height: "37px",  border: "1px solid #ced4da",  borderRadius: "0.25rem",  color: "black", };
  const labelStyle = { marginTop:"7%" };

  const [selectedEmpCategory, setSelectedEmpCategory] = useState([]); 
  const [bulkEmpCategory, setBulkEmpCategory] = useState("0");
  const [EmpCategoryOption, setEmpCategoryOption] = useState("0");

  const [selectedEmpType, setSelectedEmpType] = useState({ value: 0, label: 'All'});


  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
});

  const resetForm = (e) => {
    debugger
    e.preventDefault(); 
    setSelectedPayroll({ label: "", value: 0 });
    setSelectedYear({ value: 0, label: 'Select Year'});
    setSelectedMonth({ value: 0, label: 'Select Month'});
    setMemberShipNo('');
    setEndDate('');
    setEndTime('');
    setSelectedEmpCategory([]); 
  };

  


  useEffect(() => {
    let left =$(document).scrollLeft();
    let top =$(document).scrollTop(); 

        loadYearOptions();
        loadMonthOptions();
        loadPayrollOptions();
        loadEmployeeCategoryOptions(); 

    $(document).scrollLeft(left);
    $(document).scrollTop(top);
  }, []);

  const loadYearOptions = () => {
    instance.get(`common/getfsmdropdownyear`).then((res) => {
      res.data.res.push({ value: 0, label: 'Select Year'});
        setYearData(res.data.res);});
};
const loadMonthOptions = () => {
    instance.post(`common/getfsmdropdownmonth`).then((res) => {
      res.data.res.push({ value: 0, label: 'Select Month'});
        setMonthData(res.data.res);});
};
const loadPayrollOptions = () => {
    instance.post(`employee/getdropdownpayroll`).then((res) => {
        setPayrollData(res.data.res);});
};

const loadEmployeeCategoryOptions = () => {
  instance.post(`common/GetDropDownFSMMEmployeeCategory`).then((res) => {
    res.data.res.push({ value: 0, label: 'Select Month'});
    setEmpCategoryOption(res.data.res);});
};

  const { register, control } = useForm(
    {
      mode: "onTouched",
    }
  );

  


  const viewReport = () => {
    
    //console.log('bulkEmpCategory:  ',bulkEmpCategory); 
    
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "FairShopManagement/SalaryDeduction/MonthlyDeduction.aspx?";
      src = src + "tkcnfrce=" + Token
        +"&payrollid=" + selectedPayroll.value
        +"&year=" + selectedYear.value
        + "&month="+ selectedMonth.value 
        + "&membershipno=" + memberShipNo
        +"&issalary=1"
        +"&enddate=" + enddate
        +"&endtime=" + endtime 
        +"&empcategory="+ bulkEmpCategory
        +"&emptype="+ selectedEmpType.value 
        ; 

      //Create a dynamic iframe here and append this to div tag
      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    };

    const EmpTypeOptions = [ 
      { value: "0", label: "All" },
      { value: "1", label: "Active" },
      { value: "2", label: "In Active" }
  ];

  return (
    <>
      <ToastLoad />
      <div id="accordion">
        <div className="card">
          <div className="card-body">
            <div className="form-row">
              <div className="form-group col-md-4">                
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
              <div className="form-group col-md-4">
                    <div className="row">
                        <div className="col-lg-5 text-right">
                            <label className="control-label" style={labelStyle}>Select Year : </label>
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
              <div className="form-group col-md-4">
                  <div className="row">
                      <div className="col-lg-5 text-right">
                          <label className="control-label" style={labelStyle}>Select Month : </label>
                      </div>
                      <div className="col-lg-7">
                      <Controller
                          control={control}
                          name="monthid"
                          render={({ onChange }) => (
                              <Select
                                  styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                  options={monthData ? monthData : []}
                                  onChange={(val) => { onChange((val.label,val.value), 
                                      setSelectedMonth({value:val.value,label:val.label}));
                                      // loadGetPayroll(val);
                                  }}
                                  value={{ label:selectedMonth.label, value: selectedMonth.value}}
                                  />
                          )}
                      />
                      </div>
                  </div>
              </div>
               <div className="form-group col-md-4">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label required" style={labelStyle}>End Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="enddate"
                      id="enddate"
                      value={enddate}
                      onChange={(e) => {
                        setEndDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-4">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label " style={labelStyle}>End Time: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="time"
                      style={inputStyle}
                      name="endtime"
                      id="endtime"
                      value={endtime}
                      onChange={(e) => {
                        setEndTime(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>



            <div className="form-group col-md-4">
                <div className="row">
                    <div className="col-lg-5 text-right">
                        <label className="control-label" style={labelStyle}>Membership no : </label>
                    </div>
                    <div className="col-lg-7">
                        <input type="text" style={inputStyle} onChange={(e) => { setMemberShipNo(e.target.value);}} value={memberShipNo} />
                    </div>
                </div>
            </div> 

                    
            <div className="form-group col-md-4">
                <div className="row">
                    <div className="col-lg-5 text-right">
                        <label className="control-label" style={labelStyle}>Employee Category : </label>
                    </div>
                    <div className="col-lg-7">
                    <Controller control={control}
                                                    name="storepermit"
                                                    render={() =>
                                            (
                                            <Select isMulti
                                                    isClearable
                                                    className="basic-multi-select"
                                                    classNamePrefix="select"
                                                    options={EmpCategoryOption ? EmpCategoryOption : []}
                                                    value={selectedEmpCategory}
                                                    components={animatedComponents}
                                                    styles={{
                                                                clearIndicator: ClearIndicatorStyles,
                                                                menu: (provided) => ({
                                                                                ...provided,
                                                                                zIndex: 99999,
                                                                            }),
                                                            }}
                                                    onChange={(e) => {
                                                                        if (e) 
                                                                        {
                                                                            setSelectedEmpCategory(e);
                                                                            setBulkEmpCategory(BulkDataToStringFn(e,"value"));
                                                                        } 
                                                                        else 
                                                                        {
                                                                            setSelectedEmpCategory([]);
                                                                            setBulkEmpCategory("0");
                                                                        }
                                                                }}
                                                />

                                                )}
                                              
                                                />

                    </div>
                </div>
            </div> 


            <div className="form-group col-md-4">
                  <div className="row">
                      <div className="col-lg-5 text-right">
                          <label className="control-label" style={labelStyle}>Employee Type : </label>
                      </div>
                      <div className="col-lg-7">
                      <Controller
                          control={control}
                          name="monthid"
                          render={({ onChange }) => (
                              <Select
                                  styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                  options={EmpTypeOptions} 
                                  onChange={(val) => { onChange((val.label,val.value), 
                                      setSelectedEmpType({value:val.value,label:val.label}));
                                      // loadGetPayroll(val);
                                  }}
                                  value={{ label:selectedEmpType.label, value: selectedEmpType.value}}
                                  />
                          )}
                      />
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

export default MonthlyDeductionList;
