import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import moment from "moment";
import $ from "jquery";

function VoucherDetails() {
  const globalValue = useContext(GlobalValue);
  const [storeData, setStoreData] = useState([]);
  const [selectedStore, setSelectedStore] = useState({ value: '',label: ""});
  const [voucherTypeList, setvoucherTypeList] = useState([]);
  const [selectedvoucherType, setSelectedvoucherType] = useState({ value: '1',label: "Journal Voucher (JV)"}); 
  
  const [fromdate, setFromDate] = useState(moment(new Date()).format("YYYY-MM-DD") );
  const [toDate, setToDate] = useState(moment(new Date()).format("YYYY-MM-DD"));
  const [selectedVoucherNo, setVoucherNo] = useState("");
  const [fiscalYears, setFiscalYears] = useState([]);
  const [selectedfiscalYear, setSelectedFiscalYear] =  useState({ value: '',label: ""}); 


  const inputStyle = {
    width: "100%",
    height: "37px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };
  const labelStyle = { marginTop: "7%" };

  const resetForm = (e) => {
    debugger;
    e.preventDefault();
    setFromDate(moment(new Date()).format("YYYY-MM-DD"));
    setToDate(moment(new Date()).format("YYYY-MM-DD"));
    setVoucherNo("");
    setSelectedStore({ label: "", value: ''});
    setSelectedvoucherType({ value: '1',label: "Journal Voucher (JV)"})
    setSelectedFiscalYear({ value: '',label: ""})
  };



  const generateFiscalYears = () => {
    const fiscalYears = [];
    let currentYear = new Date().getFullYear();
    let startYear = 2023;
    fiscalYears.push({ value: '',  label: '', startDate: '', endDate: '' });
    while (startYear <= currentYear) {
      let startDate = `${startYear}-Jul-01`;
      let endDate = `${startYear + 1}-Jun-30`;
      let fiscalYear = `${startYear}-${startYear + 1}`;
      fiscalYears.push({ value: fiscalYear,  label: fiscalYear, startDate: startDate, endDate: endDate });
      startYear++;  
    }
    console.log(fiscalYears);
    return fiscalYears;
  };


  useEffect(() => {
    let left = $(document).scrollLeft();
    let top = $(document).scrollTop();
    loadStoreOptions();
    loadVoucherType();
    setFiscalYears(generateFiscalYears());
    $(document).scrollLeft(left);
    $(document).scrollTop(top);
    
  }, []);
  
  const loadStoreOptions = () => {
    //debugger
    instance
      .post(
        `common/getdropdownpermitcalltype/fsm_permit_store/${globalValue.userid}/1`
      )
      .then((res) => {
        setStoreData(res.data.res);
        // console.log(res.data.res);
      });
  };

  const loadVoucherType = () => {
    instance
     .post("common/getfsmcommonselectbyhierarchy/VoucherType/0/0/0")
     .then((res) => setvoucherTypeList(res.data.res));
 };
  

  const { register, control } = useForm({
    mode: "onTouched",
  });

  const handelCloseDateChange = (e) => {
    debugger;
    if (fromdate == null || fromdate > e.target.value) {
      toast.warning("From Date cannot be grater then To Date");
      setToDate("");
    } else {
      debugger;
      setToDate(e.target.value);
    }
  };

  const setFromdateToDate = (e) => {
  const fisYear = fiscalYears.find(x=>x.value===e.value)||null; 
  if(fisYear.value!==""){
   setFromDate(moment(new Date(fisYear.startDate)).format("YYYY-MM-DD") ); 
   setToDate(moment(new Date( fisYear.endDate )).format("YYYY-MM-DD") ); 
  }
}

  const viewReport = () => {

      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "FairShopManagement/VoucherReport/VoucherDetails/VoucherDetailsRpt.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fromdate +
        "&todate=" +
        toDate +
        "&vouchertypeid=" +
        selectedvoucherType.value +
        "&storeid=" +
        selectedStore.value+
        "&voucherno=" +
        selectedVoucherNo+
        "&companyid=" +""

        ;

      //Create a dynamic iframe here and append this to div tag
      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
  
  };

  return (
    <>
      <ToastLoad />
      <div id="accordion">
        <div className="row">
          <div className="col-md-4">

          </div>
          <div className="col-md-4" style={{background:""}}>
              <div className="card">
                  <div className="card-body">
    
                    <div className="form-row" style={{marginBottom:"5px"}}>
                      <div className="col-lg-4 text-right">
                        <label className="control-label" style={labelStyle}>
                          Voucher Type:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <Controller
                          control={control}
                          name="voucherType"
                          render={({ onChange }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({ ...provided, zIndex: 9999 }),
                              }}
                              options={voucherTypeList}
                              onChange={(e) => {
                                onChange(
                                  (e.value, e.label),
                                  setSelectedvoucherType({
                                    label: e.label,
                                    value: e.value,
                                  })
                                );
                              }}
                              value={{
                                label: selectedvoucherType.label
                                  ? selectedvoucherType.label
                                  : "",
                                value: selectedvoucherType.value
                                  ? selectedvoucherType.value
                                  : 0,
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>

                  <div className="form-row" style={{marginBottom:"5px"}}>
                          <div className="col-lg-4 text-right">
                            <label className="control-label" style={labelStyle}>
                              Store:
                            </label>
                          </div>
                          <div className="col-lg-8">
                            <Controller
                              control={control}
                              name="storeid"
                              render={({ onChange }) => (
                                <Select
                                  styles={{
                                    menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                  }}
                                  options={storeData}
                                  onChange={(e) => {
                                    onChange(
                                      (e.value, e.label),
                                      setSelectedStore({
                                        label: e.label,
                                        value: e.value,
                                      })
                                    );
                                  }}
                                  value={{
                                    label: selectedStore.label
                                      ? selectedStore.label
                                      : "",
                                    value: selectedStore.value
                                      ? selectedStore.value
                                      : 0,
                                  }}
                                />
                              )}
                            />
                          </div>
                        </div>

                        <div className="form-row" style={{marginBottom:"5px"}}>
                          <div className="col-lg-4 text-right">
                            <label className="control-label" style={labelStyle}>
                              Account Year:
                            </label>
                          </div>
                          <div className="col-lg-8">
                            <Controller
                              control={control}
                              name="accountYear"
                              render={({ onChange }) => (
                                <Select
                                  styles={{
                                    menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                  }}
                                  options={fiscalYears}
                                  onChange={(e) => {
                                    onChange(
                                      (e.value, e.label),
                                      setSelectedFiscalYear({
                                        label: e.label,
                                        value: e.value,
                                      }),
                                      
                                    );
                                    //here may i can call another methood? 
                                   setFromdateToDate(e)
                                  }}
                                  value={{
                                    label: selectedfiscalYear.label
                                      ? selectedfiscalYear.label
                                      : "",
                                    value: selectedfiscalYear.value
                                      ? selectedfiscalYear.value
                                      : 0,
                                  }}
                                />
                              )}
                            />
                          </div>
                        </div>

                        <div className="form-row" style={{marginBottom:"5px"}}>
                          <div className="col-lg-4 text-right">
                          <label
                          className="control-label"
                          style={labelStyle}
                          >
                          Voucher NO:
                          </label>
                          </div>
                          <div className="col-lg-8">
                          <input
                          type="text"
                          style={inputStyle}
                          name="voucherno"
                          id="voucherno"
                          value={selectedVoucherNo} 
                          onChange={(e) => {
                          setVoucherNo(e.target.value);
                          }}
                          ref={register}
                          />
                          </div>
                        </div>

                   
                        <div className="form-row" style={{marginBottom:"5px"}}>
                          <div className="col-lg-4 text-right">
                          <label
                          className="control-label"
                          style={labelStyle}
                          >
                          From Date:{" "}
                          </label>
                          </div>
                          <div className="col-lg-8">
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
                      <div className="form-row" style={{marginBottom:"8px"}}>
                      <div className="col-lg-4 text-right">
                    <label
                      className="control-label"
                      style={labelStyle}
                    >
                      To Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-8">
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

                      <div className="form-row">
                        <div  className="col-md-12"
                        style={{ borderTop: "1px solid #ccc", paddingTop: "8px" }}>
                        <div className="text-right">
                          <ul className="list-inline m-0">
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
                   
                          </ul>
                        </div>
                        </div>
                      </div>
                </div>
              </div>

          </div>
          <div className="col-md-4">
          </div>
        </div>
    
      </div>
    </>
  );
}

export default VoucherDetails;  
