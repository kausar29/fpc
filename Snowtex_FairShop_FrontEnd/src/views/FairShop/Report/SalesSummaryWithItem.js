import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { RequisitionTypeList, OrderTypeList } from "src/CommonFunction";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import moment from "moment";
import $ from "jquery";

function SalesSummaryWithItemList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const [payrollData, setPayrollData] = useState([]);
  const [selectedPayroll, setSelectedPayroll] = useState({
    value: 0,
    label: "",
  });

  const [storeData, setStoreData] = useState([]);
  const [selectedStore, setSelectedStore] = useState({
    value: 3,
    label: "SFPC Online (SFPC)",
  });
  const [categoryOption, setCategoryOption] = useState();
  const [selectedCategory, setSelectedCategory] = useState({
    label: "",
    value: 0,
  });
  const [subCategoryOption, setSubCategoryOption] = useState();
  const [selectedSubCategory, setSelectedSubCategory] = useState({
    label: "",
    value: 0,
  });
  const [itemOption, setItemOption] = useState();
  const [selectedItem, setSelectedItem] = useState({ label: "", value: 0 });

  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: 0,
  });

  const [selectedRequisitionType, setSelectedRequisitionType] = useState({
    label: "",
    value: -1,
  });
  const [selectedOrderType, setSelectedOrderType] = useState({
    label: "Payment Completed",
    value: 5,
  });

  const [fromdate, setFromDate] = useState(
    moment(new Date()).format("YYYY-MM-DD")
  );
  const [checkBox, setCheckBox] = useState(false);
  const [paidCheckBox, setPaidCheckBox] = useState(false);
  const [toDate, setToDate] = useState(moment(new Date()).format("YYYY-MM-DD"));
  const [memberShipNo, setMemberShipNo] = useState("");
  const [invoiceNo, setInvoiceNo] = useState("");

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
    setSelectedPayroll({ label: "", value: 0 });
    setSelectedItemGroup({ label: "", value: 0 });
    setMemberShipNo("");
    setInvoiceNo("");

    setSelectedStore({ label: "SFPC Online (SFPC)", value: 3 });
    setSelectedCategory({ label: "", value: 0 });
    setSelectedSubCategory({ label: "", value: 0 });
    setSelectedItem({ label: "", value: 0 });
    setSelectedRequisitionType({
      label: "",
      value: -1,
    });
    setSelectedOrderType({ label: " Payment Completed", value: 5 });
    
  };

  useEffect(() => {
    let left = $(document).scrollLeft();
    let top = $(document).scrollTop();
    loadPayrollOptions();
    loadItemGroupOptions();
    loadStoreOptions();
    loadCategoryOptions();

    $(document).scrollLeft(left);
    $(document).scrollTop(top);
  }, []);
  const loadPayrollOptions = () => {
    instance.post(`employee/getdropdownpayroll`).then((res) => {
      setPayrollData(res.data.res);
    });
  };

  const loadItemGroupOptions = () => {
    instance
      .post(
        `common/getdropdownpermitcalltype/fsm_item_groups/${globalValue.userid}/1`
      )
      .then((res) => {
        setItemGroupData(res.data.res);
      });
  };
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
  const loadCategoryOptions = () => {
    instance
      .post(`common/getfsmcommonselectbyhierarchy/Item/0/0/0`)
      .then((res) => {
        setCategoryOption(res.data.res);
      });
  };
  const loadSubCategoryOptions = (x) => {
    setSelectedSubCategory({ label: "", value: 0 });
    setSelectedItem({ label: "", value: 0 });
    setItemOption([]);
    instance
      .post(`common/getfsmcommonselectbyhierarchy/Item/${x}/0/0`)
      .then((res) => {
        setSubCategoryOption(res.data.res);
      });
  };
  const loadItemOptions = (x) => {
    setSelectedItem({ label: "", value: 0 });
    instance
      .post(`common/getfsmcommonselectbyhierarchy/Item/${x}/0/0`)
      .then((res) => {
        setItemOption(res.data.res);
      });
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

  const viewReport = (report_name) => {
    if (fromdate && toDate) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "FairShopManagement/SalesSummaryWithItem/SalesSummaryWithItemRpt.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&name=" +
        report_name + 
        "&fromdate=" +
        fromdate +
        "&todate=" +
        toDate +
        "&membershipno=" +
        memberShipNo +
        "&transactiontype=" +
        selectedPayroll.value +
        "&storeid=" +
        selectedStore.value +
        "&categoryid=" +
        selectedCategory.value +
        "&subcategoryid=" +
        selectedSubCategory.value +
        "&itemid=" +
        selectedItem.value +
        "&itemgroupid=" +
        selectedItemGroup.value +
        "&invoiceno=" +
        invoiceNo +
        "&requisitiontype=" +
        selectedRequisitionType.value +
        "&ordertype=" +
        selectedOrderType.value
        +"&companygroupyesno=" +
        (checkBox ? 1 : 0)
        +"&ispaidamount=" +
        (paidCheckBox ? 1 : 0);

      //Create a dynamic iframe here and append this to div tag
      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please Select All Required Fields..!!!");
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
                    <label className="control-label" style={labelStyle}>
                      Select Payroll :{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="payrollid"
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
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label
                      className="control-label required"
                      style={labelStyle}
                    >
                      From Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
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

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label
                      className="control-label required"
                      style={labelStyle}
                    >
                      To Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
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

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label" style={labelStyle}>
                      Member Ship ID:{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="text"
                      style={inputStyle}
                      name="memberShipNo"
                      id="memberShipNo"
                      value={memberShipNo}
                      onChange={(e) => {
                        setMemberShipNo(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label" style={labelStyle}>
                      Item Group:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="itemgroupid"
                      render={({ onChange }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={itemGroupData ? itemGroupData : []}
                          onChange={(val) => {
                            onChange(
                              (val.value, val.label),
                              setSelectedItemGroup({
                                label: val.label,
                                value: val.value,
                              })
                            );
                          }}
                          value={{
                            label: selectedItemGroup.label
                              ? selectedItemGroup.label
                              : "",
                            value: selectedItemGroup.value
                              ? selectedItemGroup.value
                              : 0,
                          }}
                        />
                      )}
                      // rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label" style={labelStyle}>
                      Category:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="categoryid"
                      render={({ onChange }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={categoryOption}
                          onChange={(e) => {
                            onChange(
                              (e.value, e.label),
                              loadSubCategoryOptions(e.value),
                              setSelectedCategory({
                                label: e.label,
                                value: e.value,
                              })
                            );
                          }}
                          value={{
                            label: selectedCategory.label
                              ? selectedCategory.label
                              : "",
                            value: selectedCategory.value
                              ? selectedCategory.value
                              : 0,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label" style={labelStyle}>
                      Sub Category:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="subcategoryid"
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={subCategoryOption}
                          onChange={(e) => {
                            onChange(
                              (e.value, e.label),
                              loadItemOptions(e.value),
                              setSelectedSubCategory({
                                label: e.label,
                                value: e.value,
                              })
                            );
                          }}
                          value={{
                            label: selectedSubCategory.label
                              ? selectedSubCategory.label
                              : "",
                            value: selectedSubCategory.value
                              ? selectedSubCategory.value
                              : 0,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label" style={labelStyle}>
                      Items:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="itemid"
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={itemOption}
                          onChange={(e) => {
                            onChange(
                              (e.value, e.label),
                              setSelectedItem({
                                label: e.label,
                                value: e.value,
                              })
                            );
                          }}
                          value={{
                            label: selectedItem.label ? selectedItem.label : "",
                            value: selectedItem.value ? selectedItem.value : 0,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label" style={labelStyle}>
                      Store:
                    </label>
                  </div>
                  <div className="col-lg-7">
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
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label" style={labelStyle}>
                      Requisition Type:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="requisitiontypeid"
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={RequisitionTypeList}
                          onChange={(e) => {
                            onChange(
                              (e.value, e.label),
                              setSelectedRequisitionType({
                                label: e.label,
                                value: e.value,
                              })
                            );
                          }}
                          value={{
                            label: selectedRequisitionType.label
                              ? selectedRequisitionType.label
                              : "",
                            value: selectedRequisitionType.value
                              ? selectedRequisitionType.value
                              : 0,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-5 text-right">
                    <label className="control-label" style={labelStyle}>
                      Order Type:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="ordertypeid"
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={OrderTypeList}
                          onChange={(e) => {
                            onChange(
                              (e.value, e.label),
                              setSelectedOrderType({
                                label: e.label,
                                value: e.value,
                              })
                            );
                          }}
                          value={{
                            label: selectedOrderType.label
                              ? selectedOrderType.label
                              : "",
                            value: selectedOrderType.value
                              ? selectedOrderType.value
                              : 0,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-12 text-center">
                    <label className="control-label">
                      <input
                        type="checkbox"
                        name="includingemployee"
                        onChange={(e) => {
                          setCheckBox(e.target.checked);
                          //getStockInventoryList(pramsNumber,e.target.checked);
                        }}
                        defaultChecked={checkBox}
                        style={{
                          marginTop: "12px",
                          marginLeft: 100,
                          marginRight: "10px",
                        }}
                      />Is Company Wise Summary?
                    </label>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-12 text-center">
                    <label className="control-label">
                      <input
                        type="checkbox"
                        name="ispaidamount"
                        onChange={(e) => {
                          setPaidCheckBox(e.target.checked);
                          //getStockInventoryList(pramsNumber,e.target.checked);
                        }}
                        defaultChecked={paidCheckBox}
                        style={{
                          marginTop: "12px",
                          marginLeft: 100,
                          marginRight: "10px",
                        }}
                      />Is Paid Amount?
                    </label>
                  </div>
                </div>
              </div>


              <div
                className="col-md-12"
                style={{ borderTop: "1px solid #52705ed6", paddingTop: "15px" }}
              >
                <div className="text-center">
                  <ul className="list-inline m-0">
                    <li className="list-inline-item">
                      <button
                        type="submit"
                        onClick={()=>viewReport('all')}
                        class="btn btn-primary"
                        data-placement="top"
                        title="View"
                        data-toggle="collapse"
                        data-target="#collapseOne"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <i class="fa fa-search"></i>View All 
                      </button>
                    </li>
                    <li className="list-inline-item">
                      <button
                        type="submit"
                        onClick={()=>viewReport('item')}
                        class="btn btn-info"
                        data-placement="top"
                        title="View"
                        data-toggle="collapse"
                        data-target="#collapseOne"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <i class="fa fa-search"></i>Item Wise
                      </button>
                    </li>
                    <li className="list-inline-item">
                      <button
                        type="submit"
                        onClick={()=>viewReport('employee')}
                        class="btn btn-warning"
                        data-placement="top"
                        title="View"
                        data-toggle="collapse"
                        data-target="#collapseOne"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <i class="fa fa-search"></i>Employee Wise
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

export default SalesSummaryWithItemList;
