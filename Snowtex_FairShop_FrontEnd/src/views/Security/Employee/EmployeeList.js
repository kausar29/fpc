import React, { useState, useEffect, useContext } from "react";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { confirmAlert } from "react-confirm-alert";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import DataTable from "react-data-table-component";
import ToastLoad from "src/reusable/ToastLoad";
import tableIcons from "src/views/table_mui/TableMui";
import * as Yup from "yup";
import moment from "moment";
import Select from "react-select";

import LoaderBar from "src/reusable/LoaderBar";

//require("../FairShop/styles.css");

function EmployeeList() {
  const history = useHistory();
  const globalValue = useContext(GlobalValue);
  const [payrollData, setPayrollData] = useState([]);
  const [selectedPayroll, setSelectedPayroll] = useState({
    value: 0,
    label: "",
  });
  const [loadingBarYesNo, setLoadingBarYesNo] = useState(0);
  const [newUserCreateYesNo, setNewUserCreateYesNo] = useState(false);
  const [memberCreateUpdateYesNo, setMemberCreateUpdateYesNo] = useState(false);
  const labelStyle = { marginTop:"7%",color:"white" };

  useEffect(() => {
    loadPayrollOptions();
  }, []);

  const loadPayrollOptions = () => {
    setLoadingBarYesNo(1);
    instance.post(`employee/getdropdownpayroll`).then((res) => {
      setLoadingBarYesNo(0);
      setPayrollData(res.data.res);
    });
  };

  const loadGetPayroll = (data) => {
    setLoadingBarYesNo(1);
    debugger;
    data.id = globalValue.userid;
    data.salerateyesno = newUserCreateYesNo == true ? 1 : 0;
    data.serialno = memberCreateUpdateYesNo == true ? 1 : 0;
    console.log(data);
    instance
      .post(`employee/createupdateallemployee`, JSON.stringify(data))
      .then((res) => {
        setLoadingBarYesNo(0);
        res.data.res === "Success"
          ? toast.success(res.data.res)
          : toast.warning(res.data.res);
        reset();
      });
  };

  // function resetForm(e) {
  //     setSelectedPayroll({value: 0, label: ""});
  //     reset();

  //  }

  const schema = Yup.object().shape({
    id: Yup.string().required("Select Your Payroll"),
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  <LoaderBar />;
  return (
    <div>
      <ToastLoad />
      <div id="accordion">  
        <div className="card-body">
    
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
                    <div className="col-md-4 text-right">
                        <label className="control-label required" style={labelStyle}> Select Payroll :{" "} </label>
                    </div>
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
                                loadGetPayroll(val);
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
                            setNewUserCreateYesNo(e.target.checked);
                          }}
                          style={{ marginRight: "10px" }}
                          defaultValue={newUserCreateYesNo}
                        />{" "} Is New Login User?  
                      </div>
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
                        setMemberCreateUpdateYesNo(e.target.checked);
                        }}
                        style={{ marginRight: "10px" }}
                        defaultValue={memberCreateUpdateYesNo}
                        />{" "}  Is Member Ship Information new or update?
                    </div>
                    <div  className="col-md-4">
                    </div>
                  </div>
                </div>

{/* 
                  <div
                    className="form-group col-md-12"
                    style={{
                      backgroundColor: "#006880",
                      paddingTop: "10px",
                      paddingBottom: "2px",
                    }}
                  >
                    <div className="row form-group">
                      <label
                        className="col-md-2 control-label required"
                        style={{ paddingTop: "10px", color: "white" }}
                      >
                        Select Payroll :{" "}
                      </label>
                      <div className="col-md-4">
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
                                loadGetPayroll(val);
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
                      <div
                        className="col-md-2"
                        style={{ paddingTop: "10px", color: "white" }}
                      >
                        <input
                          type="checkbox"
                          onChange={(e) => {
                            setNewUserCreateYesNo(e.target.checked);
                          }}
                          style={{ marginRight: "10px" }}
                          defaultValue={newUserCreateYesNo}
                        />{" "}
                        Is New Login User?
                      </div>
                      <div
                        className="col-md-4"
                        style={{ paddingTop: "10px", color: "white" }}
                      >
                        <input
                          type="checkbox"
                          onChange={(e) => {
                            setMemberCreateUpdateYesNo(e.target.checked);
                          }}
                          style={{ marginRight: "10px" }}
                          defaultValue={memberCreateUpdateYesNo}
                        />{" "}
                        Is Member Ship Information new or update?
                      </div>
                    </div>
                  </div> */}


                </div>
            ) : (
              <LoaderBar />
            )}
        
        </div>
      </div>
    </div>
  );
}

export default EmployeeList;
