import React, { useState, useEffect, useContext } from "react";
import { useForm, Controller } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import LoaderBar from "src/reusable/LoaderBar";

function EmployeeDeduction() {
  const history = useHistory();
  const globalValue = useContext(GlobalValue);
  const [payrollData, setPayrollData] = useState([]);
  const [selectedPayroll, setSelectedPayroll] = useState({ value: 0,label: ""});
  const [loadingBarYesNo, setLoadingBarYesNo] = useState(0);
  const [allEmployee, setAllEmployee] = useState(false);
  const [yearData, setYearData] = useState([]);
  const [selectedYear, setSelectedYear] = useState({ value: new Date().getFullYear(), label: new Date().getFullYear()});
  const [monthData, setMonthData] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState({ value: new Date().getMonth()+1, label: new Date().toLocaleString('en-EN', { month: "long" })});
  const labelStyle = { marginTop:"7%",color:"white" };

  useEffect(() => {
    loadPayrollOptions();
    loadYearOptions();
    loadMonthOptions ();
  }, []);

  const loadPayrollOptions = () => {
    setLoadingBarYesNo(1);
    instance.post(`employee/getdropdownpayroll`).then((res) => {
      setLoadingBarYesNo(0);
      setPayrollData(res.data.res);
    });
  };

  const loadYearOptions = () => {
    instance.get(`common/getfsmdropdownyear`).then((res) => {
        setYearData(res.data.res);});
};
const loadMonthOptions = () => {
    instance.post(`common/getfsmdropdownmonth`).then((res) => {
        setMonthData(res.data.res);});
}; 




  const loadGetPayroll = () => {
   
   var allEmp = allEmployee == true ? 1 : 0;
    var year = selectedYear.value;
    var month = selectedMonth.value;
   if(selectedYear.value>0 &&selectedMonth.value>0){
    setLoadingBarYesNo(1);
    instance
      .get(`employee/GetSalaryDeduction/${selectedPayroll.value}/${allEmp}/${globalValue.userid}`)
      .then((res) => {
        debugger
        setLoadingBarYesNo(0); 
        toast.success(res.data.res);
        /*res.data.res === "Success"
          ? toast.success(res.data.res)
          :*/ //toast.warning("Already Exists");
        //reset();
      });
    }
    else
        toast.warning("Please select a payroll or check all employee!");
  };

  const {  control } = useForm(
    {
      mode: "onTouched"
    }
  );
  <LoaderBar />;
  return (
    <div>
      <ToastLoad />
      
        <div className="card-body">
          <div>
            {loadingBarYesNo == 0 ? (
                <div className="row">
                  <div className="col-md-4"> </div>

                  <div className="col-md-4"  style={{
                  backgroundColor: "#006880",
                  paddingTop: "40px",
                  paddingRight:"40px", 
                  paddingBottom: "2px",
                }}>
                      <div className="row form-group">
                      <label
                            className="col-md-4 control-label "
                            style={{ paddingTop: "10px", color: "white" }}
                          >
                            Select Payroll :{" "}
                          </label>
                          <div className="col-md-8">
                            <Controller
                              control={control}
                              name="transactionid"
                              render={({ onChange }) => (
                                <Select
                                  styles={{
                                    menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                  }}
                                  options={payrollData ? payrollData : []}
                                  onChange={(val) => {
                                    onChange(
                                      (val.value, val.label),
                                      setSelectedPayroll({
                                        label: val.label,
                                        value: val.value,
                                      })
                                    );
                                   // loadGetPayroll(val);
                                  }}
                                  value={{
                                    label: selectedPayroll.label
                                      ? selectedPayroll.label
                                      : "",
                                    value: selectedPayroll.value
                                      ? selectedPayroll.value
                                      : "",
                                  }}
                                />
                              )}
                            />
                          </div>
                      </div>
                      {/* <div className="row form-group">
                              <div className="col-md-4 text-right">
                              <label className="control-label required" style={labelStyle}>Select Year : </label>
                              </div>
                              <div className="col-md-8">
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

                      </div> */}
                      {/* <div className="row form-group">

                            <div className="col-md-4 text-right">
                                  <label className="control-label required" style={labelStyle}>Select Month : </label>
                              </div>
                              <div className="col-md-8">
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

                      </div> */}
                      <div className="row form-group">
                      </div>
                      <div className="row form-group">
                        <div  className="col-md-4">
                        </div>
                      <div
                            className="col-md-8"
                            style={{ paddingTop: "10px", color: "white" }}
                          > 
                            <input
                              type="checkbox"
                              onChange={(e) => {
                                setAllEmployee(e.target.checked);
                                if(e.target.checked){
                                  setSelectedPayroll({
                                  label: "",
                                  value: 0,
                                })
                                }
                              }}
                              checked={allEmployee}
                              style={{ marginRight: "10px" }}
                            />{" "}
                            All Employee? 
                      </div>
                      </div>
                      <div  className="row form-group">
                        <div className="col-md-12" style={{textAlign:"right"}}>
                        <button onClick={loadGetPayroll} type="button" class="btn btn-primary" ><i class="fa fa-floppy-o"></i>Submit</button>
                        </div>
                      </div>
                  </div>
                  <div className="col-md-4">
                  </div>
                 </div>

            ) : (
              <LoaderBar />
            )}
          </div>
        </div>
     
    </div>
  );
}
export default EmployeeDeduction;
