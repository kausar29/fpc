import React, { useState, useEffect, useContext, useRef } from "react";
import {
  CInputGroup,
  CInputGroupPrepend,
  CInputGroupText,
  CInput,
} from "@coreui/react";
import Grid from "@material-ui/core/Grid";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { confirmAlert } from "react-confirm-alert";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import * as Yup from "yup";
import Select from "react-select";

import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import moment from "moment";
import $ from "jquery";
//import { Stack, TextField } from '@mui/material';

//require("../FairShop/styles.css");

function TransactionList() {
  const history = useHistory();
  const nodeRef = useRef(null);
  let reqDelay = useRef();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const grandStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    padding: "5px",
  };
  const numberStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    padding: "5px",
    textAlign: "right",
  };
  const customStyles = {
    headCells: {
      style: {
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
  };

  const globalValue = useContext(GlobalValue);

  const [checkBox, setCheckBox] = useState(false);

  const [orderSubmitYesNo, setOrderSubmitYesNo] = useState(0);
  const [barcodeScanner, setBarcodeScanner] = useState("");
  const [memberShipScanner, setMemberShipScanner] = useState("");

  function barcodeAutoFocus(x) {
    document.getElementById(x)?.focus();
  }

  const [storeData, setStoreData] = useState([]);
  const [selectedStore, setSelectedStore] = useState({
    value: 0,
    label: "",
    description: "",
    code: "",
    parentid: 0,
  });

  const [itemData, setItemData] = useState([]);
  const [selectedItem, setSelectedItem] = useState({
    value: 0,
    label: "",
    description: "",
    itemcode: "",
    barcode: "",
    weight: 0,
  });
  const [quantity, setQuantity] = useState(0);

  const [transactionData, setTransactionData] = useState([]);
  const [selectedTransaction, setSelectedTransaction] = useState({
    value: 0,
    label: "Manual",
  });

  const [salesRateData, setSalesRateData] = useState({
    id: 0,
    rate: 0,
    localrate: 0,
    description: "",
    discount: 0,
    quantity: 0,
  });
  const [salesItemList, setSalesItemList] = useState([]);
  const [grandTotal, setGrandTotal] = useState(0);
  const [paidAmount, setPaidAmount] = useState(0);
  const [dueAmount, setDueAmount] = useState(0);

  const [memberInfo, setMemberInfo] = useState({
    id: 0,
    membername: "",
    mobilenumber: "",
    address: "",
    membertype: 0,
    balance: 0,
    payrollid: 0,
    payrollconnectid: 0,
    balance:0 
  });
  const [memberShipNo, setMemberShipNo] = useState("");
  const [remarks, setRemarks] = useState("");

  const [invoiceData, setInvoiceData] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [page, setPage] = useState(1);
  const countPerPage = 10;

  useEffect(() => {
    let left = $(document).scrollLeft();
    let top = $(document).scrollTop();

    loadStoreOptions();
    barcodeAutoFocus("membershipcardno");

    $(document).scrollLeft(left);
    $(document).scrollTop(top);
  }, [page]);

  const loadTransactionOptions = () => {
    instance.post(`common/getdropdowntransactiontypemode`).then((res) => {
      setTransactionData(res.data.res);
    });
  };
  const loadStoreOptions = () => {
    if (page === 1) {
      instance
        .post(
          `common/getdropdownpermitcalltype/fsm_permit_store/${globalValue.userid}/0`
        )
        .then((res) => {
          setStoreData(res.data.res);
          if (res.data.res.length === 1) {
            setSelectedStore(res.data.res[0]);
            loadItemOptions(res.data.res[0].value);
            loadInvoiceOptions(res.data.res[0].value);
            loadTransactionOptions();
          } else {
            setSelectedStore({
              value: 0,
              label: "",
              description: "",
              code: "",
              parentid: 0,
            });
            loadItemOptions(0);
            loadInvoiceOptions(0);
            loadTransactionOptions();
          }
        });
    } else loadInvoiceOptions(selectedStore.value);
  };
  const loadInvoiceOptions = async (x) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    //debugger;
    await instance
      .post(
        "fsm_transaction/getInvoicenumberinformation/?fromdate=" +
          fromDate +
          "&todate=" +
          toDate +
          "&invoiceno=" +
          invoiceNumber +
          "&storeid=" +
          x +
          "&completed=1&transactionType=2&requisitionType=1",
        data
      )
      .then((res) => {
        //debugger;
        setInvoiceData(res.data.res);
      })
      .catch((err) => {
        setInvoiceData({});
      });
  };

  const loadItemOptions = (x) => {
    instance
      .post(`common/getfsmcommondropdownitems/-1/${x}/0/0`)
      .then((res) => {
        //debugger;
        setItemData(res.data.res);
      });
  };
  const loadSalesRateOptions = (x) => {
    instance
      .post(
        `fsm_transaction/getsalesrateonlyposbyitems/${x}/${selectedStore.value}/0`
      )
      .then((res) => {
        setSalesRateData(res.data.res);
        setQuantity(res.data.res.quantity == 1 ? 1 : 0);
      });
  };

  const changeTextFn = (x) => {
    if (x.length > 8 && x.length < 12) {
      loadMemberShipFn(x, 0);
    }
  };

  function loadMemberShipFn(x, y) {
    setSalesItemList([]);
    setGrandTotal(0);
    setPaidAmount(0);
    setDueAmount(0);
    setQuantity(0);

    setSelectedItem({
      value: 0,
      label: "",
      description: "",
      itemcode: "",
      barcode: "",
      weight: 0,
    });
    setSalesRateData({
      id: 0,
      rate: 0,
      localrate: 0,
      description: "",
      discount: 0,
      quantity: 0,
    });
    reset();

    instance
      .post(
        `fsm_transaction/getmembershipinformation/${x}/0/` + "?punchcardno=" + y
      )
      .then((res) => {
        //debugger;
        setMemberInfo(res.data.res);
        setRemarks("");
        setMemberShipScanner("");
        if (res.data.res.id > 0) setMemberShipNo(res.data.res.membershipno);
      });
  }

  const columns = [
    {
      title: "SL",
      field: "id",
      filtering: false,
      width: "5%",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },

    {
      title: "Item Description",
      field: "itemdescription",
      width: "40%",
      filtering: true,
    },
    {
      title: "Package Weight",
      field: "weightremarks",
      width: "20%",
      filtering: true,
    },
    {
      title: "Quantity",
      field: "quantity",
      filtering: true,
      render: (props) => {
        return (
          <input
            type="text"
            style={numberStyle}
            //style={{textAlign:"right"}}
            center={true}
            id="quantity"
            defaultValue={props.quantity}
            key={props.id}
            min="0"
            onChange={(e) => {UpdateItemQuantityFn(e, e.target.value, props.itemid);}}
          />
        );
      },
    },

    {
      title: "Unit Price",
      field: "salerate",
      width: "15%",
      filtering: true,
    },
    {
      title: "Discount",
      field: "discountamount",
      filtering: true,
    },
    {
      title: "Amount",
      field: "amount",
      filtering: true,
    },
    {
      title: "Delete",
      filtering: true,
      render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-danger m-0 rounded-0"
              onClick={() => handleDelete(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Delete"
            >
              <i className="fa fa-trash"></i>
            </button>
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];

  const columnInvs = [
    {
      name: "SL",
      width: "50px",
      cell: (row, index) => index + 1,
      right: true,
    },

    {
      name: "Invoice No",
      selector: "invoicenumber",
      style: { backgroundColor: "#64c785", color: "#fff", fontWeight: "bold" },
      center: true,
      width: "130px",
      sortable: true,
    },
    {
      name: "Member ID",
      selector: "membershipno",
      center: true,
      width: "120px",
      sortable: true,
    },
    {
      name: "Member Name",
      selector: "membername",
      center: true,
      width: "200px",
      sortable: true,
    },
    {
      name: "Mobile No.",
      selector: "mobilenumber",
      center: true,
      width: "120px",
      sortable: true,
    },
    {
      name: "Member From",
      selector: "address",
      center: true,
      width: "80px",
      sortable: true,
    },
    {
      name: "Transaction Date",
      selector: (row) => moment(row.transactiondate).format("DD-MM-yyyy"),
      center: true,
      width: "120px",
      sortable: true,
    },
    //    {
    //     name: "Confirm Date",
    //     selector:row => row.confirmdate? (moment(row.confirmdate).format("DD-MM-yyyy")):'',
    //     center:true,
    //     sortable: true,
    //    },
    //    {
    //     name: "Delivery Date",
    //     selector:row => row.deliverydate? (moment(row.deliverydate).format("DD-MM-yyyy")):'',
    //     center:true,
    //     sortable: true,
    //    },
    {
      name: "Payment Mode",
      selector: "paymentmode",
      center: true,
      sortable: true,
    },
    {
      name: "Discount",
      selector: "discountamount",
      right: true,
      width: "80px",
      sortable: true,
    },
    {
      name: "Total Amount",
      selector: "totalamount",
      right: true,
      width: "80px",
      sortable: true,
    },
    {
      name: "Paid Amount",
      selector: "paidamount",
      right: true,
      width: "80px",
      sortable: true,
    },
    {
      name: "Due Amount",
      selector: "dueamount",
      right: true,
      width: "80px",
      sortable: true,
    },
    {
      name: "View",
      sortable: false,
      center: true,
      width: "150px",
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item" style={{ margin: "0px" }}>
              <button
                className={
                  row.completed == 1
                    ? "btn btn-success btn-sm rounded-0"
                    : row.completed == 2
                    ? "btn btn-red btn-sm rounded-0"
                    : "btn btn-warning btn-sm rounded-0"
                }
                style={{ fontSize: "10px", color: "white", fontWeight: "bold" }}
                onClick={() => handleView(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="View Details"
              >
                {row.completed == 1
                  ? "Delivered"
                  : row.completed == 2
                  ? "Rejected"
                  : "Waiting"}{" "}
                <i className="fa fa-eye"></i>
              </button>
            </li>
          </ul>
        </div>
      ),
      // grow: 3,
    },
  ];

  function resetForm(e) {
    setMemberInfo({
      id: 0,
      membername: "",
      mobilenumber: "",
      address: "",
      membertype: 0,
      balance: 0,
      payrollid: 0,
      payrollconnectid: 0,
    });
    setMemberShipNo("");
    setRemarks("");
    setMemberShipScanner("");

    setSalesItemList([]);
    setGrandTotal(0);
    setPaidAmount(0);
    setDueAmount(0);
    setQuantity(0);
    setOrderSubmitYesNo(0);

    setSelectedItem({
      value: 0,
      label: "",
      description: "",
      itemcode: "",
      barcode: "",
      weight: 0,
    });
    setSalesRateData({
      id: 0,
      rate: 0,
      localrate: 0,
      description: "",
      discount: 0,
      quantity: 0,
    });
    barcodeAutoFocus("membershipcardno");
    reset();
  }

  const schema = Yup.object().shape({
    itemid: Yup.string(), //.required('Item Name is required'),
    barcode: Yup.string(), //.required('Please Scanning Item'),
    quantity: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const handleView = (row) => {
    // debugger;
    const id = row.id;
    history.push({
      pathname: "/fairshop/transaction/view-requisition/" + id,
    });
  };
  const addItem = async (x) => {
    if (
      salesRateData.rate != 0 &&
      quantity != 0 &&
      salesRateData.quantity >= quantity &&
      selectedItem.value > 0
    ) {
      // selectedTransaction.value
      let findNo = salesItemList.filter((f) => f.itemid == selectedItem.value);
      if (findNo.length == 0) {
        const replacementList = [
          ...salesItemList,
          {
            id: salesItemList.length + 1,
            itemid: selectedItem.value,
            barcode: x.barcode,
            itemname: selectedItem.label,
            quantity: quantity,
            itemdescription:
              salesRateData.discount == 0
                ? selectedItem.label
                : selectedItem.label + " - " + salesRateData.description,
            weightremarks: selectedItem.weight + " " + selectedItem.description,
            weight: selectedItem.weight,
            salerate: salesRateData.rate,
            localrate: salesRateData.localrate,
            discount: salesRateData.discount,
            discountamount: salesRateData.discount * quantity,
            amount: (salesRateData.rate - salesRateData.discount) * quantity,
          },
        ];
        //debugger;
        setSalesItemList(replacementList);
        loadGrandTotal(
          (salesRateData.rate - salesRateData.discount) * quantity
        );
        // reset();
        setSelectedItem({
          value: 0,
          label: "",
          description: "",
          itemcode: "",
          barcode: "",
          weight: 0,
        });
        setSalesRateData({
          id: 0,
          rate: 0,
          localrate: 0,
          description: "",
          discount: 0,
          quantity: 0,
        });
        setQuantity(0);
      } else
        toast.warning('This "' + selectedItem.label + '" already existed !!');
    }
  };

  const scanningItemAdd = (x, y) => {
    // console.log(x);
    if (x != "") {
      clearTimeout(reqDelay.current);
      //setQuantity(1);
      reqDelay.current = setTimeout(() => {
        if (y === 1) {
          let itemFind = itemData.filter((s) => s.barcode == x)[0];
          if (itemFind != null) {
            //console.log(itemFind);
            let findNo =
              salesItemList.length == 0
                ? 0
                : salesItemList.filter((f) => f.itemid == itemFind.value)
                    .length;
            if (findNo == 0) {
              instance
                .post(
                  "fsm_transaction/getaddtocartbyscanner/?storeid=" +
                    selectedStore.value +
                    "&locationid=0&countno=" +
                    salesItemList.length,
                  itemFind
                )
                .then((res) => {
                  if (res.data.res.quantity > 0) {
                    setSalesItemList([...salesItemList, res.data.res]);
                    loadGrandTotal(res.data.res.amount);
                    setBarcodeScanner("");
                  } else
                    toast.warning('This "' + x + '" item already existed !!');
                })
                .catch((err) => {});
            } else {
              // 8941161138107
              //console.log(x);
              // console.log(itemFind);
              var resetItem = salesItemList.filter(
                (f) => f.itemid == itemFind.value
              )[0];
              if (resetItem != null) {
                // console.log(resetItem);
                resetItem.quantity += checkBox ? -1 : 1;
                var oldTk = resetItem.amount;

                resetItem.discountamount =
                  resetItem.discount * resetItem.quantity;
                resetItem.amount =
                  (resetItem.salerate - resetItem.discount) *
                  resetItem.quantity;
                loadGrandTotal(resetItem.amount - oldTk);
                setBarcodeScanner("");
                var slItemList = salesItemList;
                setSalesItemList([]);
                setSalesItemList(slItemList);
                slItemList = [];
              }
            }
          } else toast.warning('This "' + x + '" item stock is unavailable!!');
        } else {
          if (x.length == 10) {
            loadMemberShipFn(x, 1);
            barcodeAutoFocus("membershipcardno");
          }
        }
      }, 100);
    }
  };

  const UpdateItemQuantityFn = async (e, val, id) => {
    if (val > 0) {
      instance
        .post(
          `fsm_transaction/getquantityonlyposbyitems/${id}/${selectedStore.value}/0`
        )
        .then((res) => {
          // debugger
          let findNo = salesItemList.filter((f) => f.itemid === id)[0];
          if (res.data.res >= val) {
            findNo.quantity = val;
            var oldTk = findNo.amount;
            findNo.discountamount = findNo.discount * findNo.quantity;
            findNo.amount =
              (findNo.salerate - findNo.discount) * findNo.quantity;
            loadGrandTotal(findNo.amount - oldTk);
          } else {
            e.target.value = findNo.quantity;
            toast.warning("Please, checking your stock quantity!!");
          }
        });
    }
  };

  const loadGrandTotal = (x) => {
    var gTk = grandTotal + x;
    setGrandTotal(gTk);
    setDueAmount(gTk - paidAmount);
  };
  const handleDelete = (row) => {
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                setSalesItemList((c) =>
                  c.filter((f) => f.itemid !== row.itemid)
                );
                loadGrandTotal(-row.amount);
                onClose();
              }}
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  };

  const invoiceCreateFn = async (x) => {
      debugger;
  if((grandTotal)  > (memberInfo.balance) &&  memberInfo.membertype === 1 ){ 
     toast.warning("Balance is not enough!");
     return; 
  }

    if (orderSubmitYesNo == 0) {
      if (salesItemList.length > 0 && memberInfo.id > 0) {
        // memberShipNo!="" && mobileNumber!="")// && mobileNumber.length==11)
        setOrderSubmitYesNo(1);
        var data = {
          id: 0,
          memberid: memberInfo.id,
          transactiontype: 2, //selectedTransaction.value,
          requistiontype: 1,
          transactiondate: null,
          membershipno: memberShipNo,
          mobilenumber: memberInfo.mobilenumber,
          membername: memberInfo.membername,
          address: memberInfo.address,
          memberbalance: memberInfo.balance,
          membertype: memberInfo.membertype,
          totalamount: grandTotal,
          paidamount: paidAmount,
          dueamount: dueAmount,
          storeid: selectedStore.value,
          locationid: 0,
          paymentmode: 0,
          completed: 1,
          adminyesno: 1,
          comments: remarks,
          // salaryyesno:memberInfo.salaryyesno,
          payrollid: memberInfo.payrollid,
          payrollconnectid: memberInfo.payrollconnectid,
          DataList: salesItemList,
        };
        var fdata = { ...data, ...globalValue };
        debugger;
        await instance
          .post("fsm_transaction/invoicegeneratebypos", fdata)
          .then((res) => {
            setOrderSubmitYesNo(0);
            if (res.data.res.id === 1 || res.data.res.id === 2 || res.data.res.id === 10) {
              var Token = localStorage.getItem("token");
              var src =
                ReportBaseURL +
                "FairShopManagement/InvoiceReoprt/InvoiceReoprt.aspx?";
              src = src + "tkcnfrce=" + Token + "&Id=" + res.data.res.referid;
              window.open(src, "_blank");
              window.focus();
              toast.success(res.data.res.result);
              resetForm();
              loadInvoiceOptions(selectedStore.value);
            } else toast.warning(res.data.res.result);
          });


      } else toast.warning("Please, checking your membershipid !!"); // or mobile number
    } else toast.warning("Already submit your order, Please wait !!");
  };

  return (
    <div>
      <ToastLoad />
      <div id="accordion">
        <div className="card-body">
          <div className="row">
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
                  Select Scanning Mode :{" "}
                </label>
                <div className="col-md-2">
                  <Controller
                    control={control}
                    name="transactionid"
                    render={({ onChange }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={transactionData ? transactionData : []}
                        onChange={(val) => {
                          onChange(
                            (val.value, val.label),
                            setSelectedTransaction({
                              label: val.label,
                              value: val.value,
                            }),
                            barcodeAutoFocus("barcodescanner")
                          );
                        }}
                        value={{
                          label: selectedTransaction.label
                            ? selectedTransaction.label
                            : "",
                          value: selectedTransaction.value
                            ? selectedTransaction.value
                            : "",
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                {selectedTransaction.value == 0 ? (
                  <div
                    className="col-md-4"
                    style={{ paddingTop: "10px", color: "white" }}
                  ></div>
                ) : (
                  <div
                    className="col-md-4"
                    style={{ paddingTop: "10px", color: "white" }}
                  >
                    <input
                      type="checkbox"
                      onChange={(e) => {
                        setCheckBox(e.target.checked);
                      }}
                      defaultChecked={checkBox}
                      style={{ marginRight: "10px" }}
                    />{" "}
                    Is Decreasing Quantity
                  </div>
                )}
                <label
                  className="col-md-2 control-label required"
                  style={{ paddingTop: "10px", color: "white" }}
                >
                  Select Store :{" "}
                </label>
                <div className="col-md-2">
                  <Controller
                    control={control}
                    name="storeid"
                    render={({ onChange }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={storeData ? storeData : []}
                        onChange={(val) => {
                          //onChange((val.value, val.label),
                          setSelectedStore(val);
                          loadItemOptions(val.value);
                          loadInvoiceOptions(val.value);
                          resetForm();
                        }}
                        value={{
                          label: selectedStore.label ? selectedStore.label : "",
                          value: selectedStore.value ? selectedStore.value : "",
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
              </div>
            </div>
            {selectedStore.value > 0 ? (
              <div className="form-group col-md-4">
                {memberInfo.id > 0 ? (
                  <div
                    className="row"
                    style={{
                      backgroundColor: "#006880",
                      paddingTop: "10px",
                      paddingBottom: "2px",
                    }}
                  >
                    <div className="form-group col-md-12">
                      <form onSubmit={handleSubmit(addItem)} autoComplete="off">
                        <div className="row">
                          <div className="form-group col-md-12">
                            <div
                              className="form-horizontal"
                              style={{ padding: "20px 20px 5px" }}
                            >
                              {selectedTransaction.value == 0 ? (
                                <div className="row form-group">
                                  <label
                                    className="col-md-3 control-label required"
                                    style={{ color: "white" }}
                                  >
                                    Select Item :{" "}
                                  </label>
                                  <div className="col-md-9">
                                    <Controller
                                      control={control}
                                      name="itemid"
                                      render={({ onChange }) => (
                                        <Select
                                          styles={{
                                            menu: (provided) => ({
                                              ...provided,
                                              zIndex: 9999,
                                            }),
                                          }}
                                          options={itemData ? itemData : []}
                                          onChange={(val) => {
                                            onChange(
                                              (val.value, val.label),
                                              setSelectedItem({
                                                value: val.value,
                                                label: val.label,
                                                description: val.description,
                                                itemcode: val.code,
                                                barcode: val.barcode,
                                                weight: val.weight,
                                              }),
                                              loadSalesRateOptions(val.value)
                                            );
                                          }}
                                          value={{
                                            label: selectedItem.label
                                              ? selectedItem.label
                                              : "",
                                            value: selectedItem.value
                                              ? selectedItem.value
                                              : 0,
                                          }}
                                          autoFocus={true}
                                        />
                                      )}
                                      //  rules={{ required: "Please Select" }}
                                    />
                                  </div>
                                </div>
                              ) : (
                                <div className="row form-group">
                                  <label
                                    className="col-md-5 control-label required"
                                    style={{ color: "white" }}
                                  >
                                    {selectedTransaction.label}:{" "}
                                  </label>
                                  <div className="col-md-7">
                                    <input
                                      type="text"
                                      style={inputStyle}
                                      autoFocus={true}
                                      id="barcodescanner"
                                      value={barcodeScanner}
                                      autocomplete="off"
                                      onChange={(e) => {
                                        setBarcodeScanner(e.target.value);
                                        scanningItemAdd(e.target.value, 1);
                                      }}
                                    />
                                  </div>
                                </div>
                              )}

                              {selectedTransaction.value == 0 ? (
                                <div className="row form-group">
                                  <label
                                    className="col-md-3 control-label required"
                                    style={{ color: "white" }}
                                  >
                                    Quantity :{" "}
                                  </label>
                                  <CInputGroup className="col-md-9">
                                    <CInput
                                      type="number"
                                      style={{
                                        height: "30px",
                                        fontWeight: "bold",
                                        fontSize: "20px",
                                      }}
                                      name="quantity"
                                      min="0"
                                      step="1"
                                      value={quantity}
                                      onChange={(e) => {
                                        setQuantity(e.target.value);
                                      }}
                                    />
                                    <CInputGroupPrepend>
                                      <CInputGroupText
                                        style={{
                                          background: "#2eb85c",
                                          fontWeight: "bold",
                                          fontSize: "13px",
                                          color: "white",
                                        }}
                                      >
                                        Stock: {salesRateData.quantity}
                                      </CInputGroupText>
                                      <CInputGroupText
                                        style={{
                                          background: "burlywood",
                                          fontWeight: "bold",
                                          fontSize: "13px",
                                        }}
                                      >
                                        {selectedItem.description}
                                      </CInputGroupText>
                                      <CInputGroupText
                                        style={{
                                          background: "#2eb85c",
                                          fontWeight: "bold",
                                          fontSize: "13px",
                                          color: "white",
                                        }}
                                      >
                                        Price :{" "}
                                        {salesRateData.rate > 0
                                          ? salesRateData.rate -
                                            salesRateData.discount
                                          : 0}
                                      </CInputGroupText>
                                    </CInputGroupPrepend>
                                  </CInputGroup>
                                </div>
                              ) : (
                                ""
                              )}
                              {selectedTransaction.value == 0 ? (
                                <div className="row form-group">
                                  <div className="col-md-12">
                                    <button
                                      type="submit"
                                      className="btn btn-primary pull-right"
                                      data-toggle="tooltip"
                                      title="Add Item"
                                    >
                                      <i className="fa fa-plus-circle"></i> Add
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                ""
                              )}
                            </div>
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                ) : (
                  ""
                )}
                <div
                  className="row"
                  style={{
                    backgroundColor: "#006880",
                    marginTop: "10px",
                    paddingTop: "10px",
                    paddingBottom: "2px",
                  }}
                >
                  <div className="form-group col-md-12">
                    <div
                      className="row form-group"
                      title="If you want scaning member ship card"
                    >
                      <label
                        className="col-md-4 control-label"
                        style={{
                          background: "#2eb85c",
                          paddingTop: "5px",
                          marginBottom: "0px",
                          fontWeight: "bold",
                          fontSize: "13px",
                          color: "white",
                        }}
                      >
                        Member Scanner
                      </label>
                      {/* <CInputGroup className="col-md-8">
                                            <CInputGroupPrepend>
                                                <CInputGroupText style={{background: "#FFD700",fontWeight: "bold",fontSize: "13px",color:"white"}}>
                                                   <input type="checkbox" 
                                                          title="If you want scaning member ship card"
                                                          onChange={(e)=>{  setMemberShipCheckBox(e.target.checked);
                                                                            barcodeAutoFocus('membershipcardno');
                                                                         }}
                                                          defaultChecked={memberShipCheckBox} 
                                                    />
                                                </CInputGroupText>
                                            </CInputGroupPrepend>
                                            <CInput type="text"
                                                    style={inputStyle} 
                                                    id="membershipcardno"
                                                    onChange={(e) => { 
                                                        setMemberShipScanner(e.target.value);
                                                        scanningItemAdd(e.target.value,2);
                                                    }} 
                                                    value={memberShipScanner}
                                            />
                                        </CInputGroup> */}
                      <div className="col-md-8">
                        <input
                          type="text"
                          id="membershipcardno"
                          style={inputStyle}
                          onChange={(e) => {
                            setMemberShipScanner(e.target.value);
                            scanningItemAdd(e.target.value, 2);
                          }}
                          autocomplete="off"
                          value={memberShipScanner}
                        />
                      </div>
                    </div>
                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label required"
                        style={{ color: "white" }}
                      >
                        Member Ship ID :{" "}
                      </label>
                      <div className="col-md-8">
                        {/* { memberShipScanner!=""?(<input type="text" style={inputStyle} value={memberShipNo} readOnly />)
                                            :(<input type="text" style={inputStyle} onChange={(e) => { setMemberShipNo(e.target.value);changeTextFn(e.target.value);}} value={memberShipNo} />)
                                            }
                                                                                         */}
                        {selectedStore.value == 4 ? (
                          <input
                            type="text"
                            style={inputStyle}
                            onChange={(e) => {
                              setMemberShipNo(e.target.value);
                              changeTextFn(e.target.value);
                            }}
                            value={memberShipNo}
                          />
                        ) : (
                          <input
                            type="text"
                            style={inputStyle}
                            value={memberShipNo}
                            readOnly
                          />
                        )}
                      </div>
                    </div>
                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label"
                        style={{ color: "white" }}
                      >
                        Member Name :{" "}
                      </label>
                      <div className="col-md-8">
                        <input
                          type="text"
                          style={inputStyle}
                          /*onChange={(e) => { setMemberName(e.target.value);}}*/ value={
                            memberInfo.membername
                          }
                          readOnly
                        />
                      </div>
                    </div>
                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label required"
                        style={{ color: "white" }}
                      >
                        Mobile Number :{" "}
                      </label>
                      <div className="col-md-8">
                        <input
                          type="text"
                          style={inputStyle}
                          /*onChange={(e) => { setMobileNumber(e.target.value);}}*/ value={
                            memberInfo.mobilenumber
                          }
                          readOnly
                        />
                      </div>
                    </div>
                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label"
                        style={{ color: "white" }}
                      >
                        Member Ship From :{" "}
                      </label>
                      <div className="col-md-8">
                        <input
                          type="text"
                          style={inputStyle}
                          /*onChange={(e) => { setAddress(e.target.value);}}*/ value={
                            memberInfo.address
                          }
                          readOnly
                        />
                      </div>
                    </div>
                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label"
                        style={{ color: "white" }}
                      >
                        Remarks :{" "}
                      </label>
                      <div className="col-md-8">
                        <input
                          type="text"
                          style={inputStyle}
                          onChange={(e) => {
                            setRemarks(e.target.value);
                          }}
                          value={remarks}
                        />
                      </div>
                    </div>
                           <div className="row form-group">
                      <label
                        className="col-md-4 control-label"
                        style={{ color: "white" }}
                      >
                       Balance :{" "}
                      </label>
                      <div className="col-md-8" style={{color:"white", fontSize:"18px"}}>
                      { memberInfo.balance} 
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="row"
                  style={{
                    backgroundColor: "#006880",
                    marginTop: "10px",
                    paddingTop: "10px",
                    paddingBottom: "2px",
                  }}
                >
                  <div className="form-group col-md-12">
                    <div className="row form-group">
                      <div className="col-md-12">
                        <ul className="list-inline m-0">
                          <li className="list-inline-item pull-left">
                            <button
                              type="reset"
                              onClick={resetForm}
                              className="btn btn-danger"
                              data-toggle="tooltip"
                              data-placement="Reset"
                              title="Reset"
                            >
                              <i className="fa fa-repeat"> </i> Clear
                            </button>
                          </li>
                          <li className="list-inline-item pull-right">
                            <button
                              type="submit"
                              className="btn btn-success"
                              data-toggle="tooltip"
                              data-placement="top"
                              title="Save"
                              onClick={invoiceCreateFn}
                            >
                              <i className="fa fa-floppy-o"></i> Create Invoice
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              ""
            )}

            {selectedStore.value > 0 ? (
              <div className="form-group col-md-8">
                <div
                  className="form-group col-md-12"
                  style={{ backgroundColor: "rgb(0 232 196)", color: "White" }}
                >
                  <div className="tab-content">
                    <div
                      className="tab-pane fade show active"
                      id="home"
                      style={{ marginTop: "0px" }}
                    >
                      <h2
                        className="text-center"
                        style={{ padding: "10px 10px 10px 15px" }}
                      >
                        Item List
                      </h2>
                      <Grid container spacing={1}>
                        <Grid item xs={12}>
                          {salesItemList ? (
                            <MaterialTable
                              icons={tableIcons}
                              title=""
                              nodeRef={nodeRef}
                              columns={columns}
                              data={salesItemList}
                              style={{
                                // whiteSpace: "pre",
                                textAlign: "right",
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

                  <div
                    className="row"
                    style={{
                      backgroundColor: "#006880",
                      marginTop: "10px",
                      paddingTop: "10px",
                      paddingBottom: "2px",
                      color: "black",
                    }}
                  >
                    <div
                      className="form-group col-md-12"
                      style={{ padding: "0px" }}
                    >
                      <div
                        className="row form-group col-md-6 pull-right"
                        style={{ padding: "0px" }}
                      >
                        <div
                          className="row form-group col-md-12"
                          style={{ padding: "0px" }}
                        >
                          <label
                            className="col-md-4 control-label"
                            style={{
                              color: "white",
                              padding: "5px",
                              marginBottom: "0px",
                            }}
                          >
                            Grand Total :{" "}
                          </label>
                          <div className="col-md-8">
                            <input
                              type="float"
                              className="text-right"
                              style={grandStyle}
                              value={
                                grandTotal +
                                (salesItemList.length > 0
                                  ? salesItemList.reduce(
                                      (tldTk, f) => tldTk + f.discountamount,
                                      0
                                    )
                                  : 0)
                              }
                            />
                          </div>
                        </div>
                        <div
                          className="row form-group col-md-12"
                          style={{ padding: "0px" }}
                        >
                          <label
                            className="col-md-4 control-label"
                            style={{
                              color: "white",
                              padding: "5px",
                              marginBottom: "0px",
                            }}
                          >
                            Discount Amount :{" "}
                          </label>
                          <div className="col-md-8">
                            <input
                              type="float"
                              className="text-right"
                              style={grandStyle}
                              value={
                                salesItemList.length > 0
                                  ? salesItemList.reduce(
                                      (tldTk, f) => tldTk + f.discountamount,
                                      0
                                    )
                                  : 0
                              }
                            />
                          </div>
                        </div>
                        <div
                          className="row form-group col-md-12"
                          style={{ padding: "0px" }}
                        >
                          <label
                            className="col-md-4 control-label"
                            style={{
                              color: "white",
                              padding: "5px",
                              marginBottom: "0px",
                            }}
                          >
                            Payable Amount :{" "}
                          </label>
                          <div className="col-md-8">
                            <input
                              type="float"
                              className="text-right"
                              style={grandStyle}
                              value={
                                grandTotal +
                                (salesItemList.length > 0
                                  ? salesItemList.reduce(
                                      (tldTk, f) => tldTk + f.discountamount,
                                      0
                                    )
                                  : 0)
                              }
                            />
                          </div>
                        </div>
                        <div
                          className="row form-group col-md-12"
                          style={{ padding: "0px" }}
                        >
                          <label
                            className="col-md-4 control-label"
                            style={{
                              color: "white",
                              padding: "5px",
                              marginBottom: "0px",
                            }}
                          >
                            Receiving Amount :{" "}
                          </label>
                          <div className="col-md-8">
                            <input
                              type="float"
                              className="text-right"
                              style={grandStyle}
                              defaultValue={paidAmount}
                              onChange={(e) => {
                                setDueAmount(
                                  grandTotal - parseFloat(e.target.value)
                                );
                                setPaidAmount(parseFloat(e.target.value));
                              }}
                            />
                          </div>
                        </div>
                        <div
                          className="row form-group col-md-12"
                          style={{ padding: "0px" }}
                        >
                          <label
                            className="col-md-4 control-label"
                            style={{
                              color: "white",
                              padding: "5px",
                              marginBottom: "0px",
                            }}
                          >
                            {dueAmount > 0 ? "Due" : "Change"} Amount :{" "}
                          </label>
                          <div className="col-md-8">
                            <input
                              type="float"
                              className="text-right"
                              style={grandStyle}
                              value={Math.abs(dueAmount)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>

        <div className="card-body">
          <div className="row">
            <div
              className="form-group col-md-12"
              style={{
                backgroundColor: "#006880",
                paddingTop: "10px",
                paddingBottom: "2px",
              }}
            >
              <div className="row form-group ">
                <div className="from-gorup col-md-1"></div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label
                        className="control-label"
                        style={{ paddingTop: "5px", color: "white" }}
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
                        value={fromDate}
                        onChange={(e) => {
                          setFromDate(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label
                        className="control-label"
                        style={{ paddingTop: "5px", color: "white" }}
                      >
                        To Date:{" "}
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="date"
                        style={inputStyle}
                        name="todate"
                        id="todate"
                        value={toDate}
                        onChange={(e) => {
                          setToDate(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label
                        className="control-label"
                        style={{ paddingTop: "5px", color: "white" }}
                      >
                        Invoice No:{" "}
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="text"
                        style={{ height: "30px" }}
                        onChange={(e) => {
                          setInvoiceNumber(e.target.value);
                        }}
                        value={invoiceNumber}
                      />
                    </div>
                  </div>
                </div>
                <div className="col-md-2" style={{ padding: "0px" }}>
                  <button
                    type="submit"
                    style={{ marginTop: "-2px" }}
                    onClick={(e) => {
                      loadInvoiceOptions(selectedStore.value);
                    }}
                    class="btn btn-primary"
                    title="Search"
                  >
                    <i class="fa fa-search"></i>Search
                  </button>
                  <div className="pull-right">
                    <ul className="list-inline m-0">
                      <li
                        className="list-inline-item"
                        style={{ padding: "0px" }}
                      ></li>
                    </ul>
                  </div>
                </div>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    {invoiceData?.items ? (
                      <DataTable
                        style={{ overflow: "scroll" }}
                        title="Invoice Number List"
                        columns={columnInvs}
                        data={invoiceData.items}
                        highlightOnHover
                        pagination
                        paginationServer
                        paginationTotalRows={invoiceData.totalCount}
                        paginationPerPage={countPerPage}
                        touchScrollEnabled={true}
                        paginationComponentOptions={{
                          noRowsPerPage: true,
                        }}
                        onChangePage={(page) => setPage(page)}
                        customStyles={customStyles}
                        noHeader={true}
                      />
                    ) : (
                      "" /* <LoaderBar />*/
                    )}
                    <br />
                  </Grid>
                </Grid>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TransactionList;
