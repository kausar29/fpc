import React, { useState, useEffect, useContext, useRef } from "react";
import Grid from "@material-ui/core/Grid";
import { useHistory } from "react-router";
import { useForm, Controller } from "react-hook-form";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import moment from "moment";
import { confirmAlert } from "react-confirm-alert"; 
import LoaderBar from "src/reusable/LoaderBar";

import DataTable from "react-data-table-component";
import Select from "react-select";
import $ from "jquery";

function ConfirmationList() {
  const history = useHistory(); 
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  // const handleChange = (event) => {
  //   setSelectedOption(event.target.value);
  // };

  const customStyles = {
    headCells: {
      style: {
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

  const [invoiceData, setInvoiceData] = useState({});
  const [confirmInvoiceData, setConfirmInvoiceData] = useState({});
  const [categoryData, setCategoryData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState({
    value: 0,
    label: "",
  });
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");

  const [page, setPage] = useState(1);
  const [confirmPage, setConfirmPage] = useState(1);
  const countPerPage = 10;

  useEffect(() => {
    let left = $(document).scrollLeft();
    let top = $(document).scrollTop();

    loadCategoryOptions();
    loadInvoiceOptions();
    debugger
    loadConfirmInvoiceOptions();

    $(document).scrollLeft(left);
    $(document).scrollTop(top);
  }, [page, confirmPage]);

  const loadCategoryOptions = () => {
    instance
      .post(
        `common/getdropdownpermitcalltype/fsm_item_groups/${globalValue.userid}/1`
      )
      .then((res) => {
        setCategoryData(res.data.res);
      });
  };
  const loadInvoiceOptions = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    //debugger;
    await instance
      .post(
        "fsm_transaction/gettrnconfirmation/?param2=" +
          fromDate +
          "&param3=" +
          toDate +
          "&param4=" +
          invoiceNumber +
          "&param5=2&param8=" +
          selectedCategory.value +
          "&param10=0",
        data
      )
      .then((res) => {
        setInvoiceData(res.data.res);
      })
      .catch((err) => {
        setInvoiceData({});
      });
  };
  const loadConfirmInvoiceOptions = () => {
    setTimeout(() => {
      //console.log(1);
      var data = {
        skip: (confirmPage - 1) * countPerPage + 1,
        take: confirmPage * countPerPage,
      };
      // debugger
      instance
        .post(
          "fsm_transaction/gettrnconfirmation/?param2=" +
            fromDate +
            "&param3=" +
            toDate +
            "&param4=" +
            invoiceNumber +
            "&param5=2&param8=" +
            selectedCategory.value +
            "&param10=1",
          data
        )
        .then((res) => {
          setConfirmInvoiceData(res.data.res);
        })
        .catch((err) => {
          setConfirmInvoiceData({});
        });
    }, 100);
  };

  const columnInvs = [
    {
      name: "SL",
      width: "50px",
      cell: (row, index) => index + 1,
      right: true,
    },
    {
      name: "Action",
      sortable: false,
      center: true,
      width: "300px",
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item" style={{ margin: "0px" }}>
              <button
                className={"btn btn-info btn-sm rounded-0"}
                style={{ fontSize: "10px", fontWeight: "bold", padding: "5px" }}
                onClick={() => handleView(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="View Details"
              >
                {" "}
                Waiting <i className="fa fa-eye"></i>
              </button>
            </li>
            <li className="list-inline-item" style={{ margin: "0px" }}>
              <button
                className={"btn btn-success btn-sm rounded-0"}
                style={{ fontSize: "10px", fontWeight: "bold", padding: "5px" }}
                onClick={() => handleApproved(row, 3)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="View Details"
              >
                {" "}
                Confirm <i className="fa fa-check"></i>
              </button>
            </li>
            <li className="list-inline-item" style={{ margin: "0px" }}>
              <button
                className={"btn btn-red btn-sm rounded-0"}
                style={{
                  fontSize: "10px",
                  color: "white",
                  fontWeight: "bold",
                  padding: "5px",
                }}
                onClick={() => handleApproved(row, 2)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="View Details"
              >
                {" "}
                Reject <i className="fa fa-times"></i>
              </button>
            </li>
          </ul>
        </div>
      ),
      // grow: 3,
    },

    {
      name: "Invoice No",
      selector: "invoicenumber",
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
    }
    ,
    {
      name: "Employee ID",
      selector: "empcode",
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
      width: "100px",
      sortable: true,
    },
    {
      name: "Discount",
      selector: "discountamount",
      right: true,
      width: "60px",
      sortable: true,
    },
    {
      name: "Total Amount",
      selector: "totalamount",
      right: true,
      sortable: true,
    },
    {
      name: "Paid Amount",
      selector: "paidamount",
      right: true,
      sortable: true,
    },
    {
      name: "Due Amount",
      selector: "dueamount",
      right: true,
      sortable: true,
    },
    {
      name: "Payment Mode",
      selector: "paymentmode",
      center: true,
      sortable: true,
    },
  ];

  const columnConInvs = [
    {
      name: "SL",
      width: "50px",
      cell: (row, index) => index + 1,
      right: true,
    },
    {
      name: "View",
      sortable: false,
      center: true,
      width: "120px",
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item" style={{ margin: "0px" }}>
              <button
                className={"btn btn-info btn-sm rounded-0"}
                style={{ fontSize: "9px", fontWeight: "bold" }}
                onClick={() => handleView(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="View Details"
              >
                View <i className="fa fa-eye"></i>
              </button>
            </li>
          </ul>
        </div>
      ),
      // grow: 3,
    },

    {
      name: "Invoice No",
      selector: "invoicenumber",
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
      name: "Employee ID",
      selector: "empcode",
      center: true,
      width: "120px",
      sortable: true,
    },
    {
      name: "Member Name",
      selector: "membername",
      center: true,
      width: "180px",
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
      sortable: true,
    },
    {
      name: "Confirm Date",
      selector: (row) =>
        row.confirmdate ? moment(row.confirmdate).format("DD-MM-yyyy") : "",
      center: true,
      sortable: true,
    },
    {
      name: "Discount",
      selector: "discountamount",
      right: true,
      sortable: true,
    },
    {
      name: "Total Amount",
      selector: "totalamount",
      right: true,
      sortable: true,
    },
    {
      name: "Paid Amount",
      selector: "paidamount",
      right: true,
      sortable: true,
    },
    {
      name: "Due Amount",
      selector: "dueamount",
      right: true,
      sortable: true,
    },
    {
      name: "Payment Mode",
      selector: "paymentmode",
      center: true,
      sortable: true,
    },
  ];
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

/* -- past 
  const handleApproved = (row, typeNo) => {
    var data = {
      id: row.id,
      completed: typeNo,
    };
    var fdata = { ...data, ...globalValue };
    instance
      .post("fsm_transaction/gettrninvoicestatuschanged", fdata)
      .then((res) => {
        typeNo == 3
          ? toast.success(
              'This "' + row.invoicenumber + '" has been confirmed!!'
            )
          : toast.warning(
              'This "' + row.invoicenumber + '" has been rejected!!'
            );
        loadInvoiceOptions();
        loadConfirmInvoiceOptions();
      });
  };
*/

const handleApproved = (row, typeNo) => {
  const actionText = typeNo === 3 ? "confirm" : "reject";
  const finalData = { id: row.id, completed: typeNo, ...globalValue };

if(typeNo == 3){
      var data = {
      id: row.id,
      completed: typeNo,
    };
    var fdata = { ...data, ...globalValue };
    instance
      .post("fsm_transaction/gettrninvoicestatuschanged", fdata)
      .then((res) => {
        typeNo == 3
          ? toast.success(
              'This "' + row.invoicenumber + '" has been confirmed!!'
            )
          : toast.warning(
              'This "' + row.invoicenumber + '" has been rejected!!'
            );
        loadInvoiceOptions();
        loadConfirmInvoiceOptions();
      });
}
 
else{
  confirmAlert({
    customUI: ({ onClose }) => {
      return (
        <div className="alert alert-warning">
          <h1>Are you sure?</h1>
          <p>
            You want to {actionText} this invoice: <strong>{row.invoicenumber}</strong>?
          </p>
          <button className="btn btn-secondary" onClick={onClose}>
            No
          </button>{" "}
          <button
            className="btn btn-primary"
            onClick={() => {
                     instance
                .post("fsm_transaction/gettrninvoicestatuschanged", finalData)
                .then((res) => {
                  typeNo === 3
                    ? toast.success(`This "${row.invoicenumber}" has been confirmed!!`)
                    : toast.warning(`This "${row.invoicenumber}" has been rejected!!`);
                  loadInvoiceOptions();
                  loadConfirmInvoiceOptions();
                })
                .catch((error) => console.error(error))
                .finally(onClose);
            }
          }

          >
            Yes, {actionText.charAt(0).toUpperCase() + actionText.slice(1)} it!
          </button>
        </div>
      );
    },
  });
}
};


  const handleView = (row) => {
    // debugger;
    const id = row.id;
    history.push({
      pathname: "/fairshop/approval/confirmation/view-confirmation/" + id,
    });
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
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-5 text-right">
                      <label
                        className="control-label"
                        style={{ paddingTop: "5px", color: "white" }}
                      >
                        Select Category :{" "}
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="categoryid"
                        render={({ onChange }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={categoryData ? categoryData : []}
                            onChange={(val) => {
                              onChange(
                                (val.value, val.label),
                                setSelectedCategory({
                                  label: val.label,
                                  value: val.value,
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
                        // rules={{ required: "Please Select" }}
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
                <div className="form-group col-md-2">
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
                        style={inputStyle}
                        onChange={(e) => {
                          setInvoiceNumber(e.target.value);
                        }}
                        value={invoiceNumber}
                      />
                    </div>
                  </div>
                </div>
                <div className="col-md-1" style={{ padding: "0px" }}>
                  <button
                    type="submit"
                    style={{ marginTop: "-2px" }}
                    onClick={(e) => {
                      loadInvoiceOptions(0);
                      loadConfirmInvoiceOptions();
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
                      <LoaderBar />
                    )}
                    <br />
                  </Grid>
                </Grid>

                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <DataTable
                      style={{ overflow: "scroll" }}
                      title="Invoice Number List"
                      columns={columnConInvs}
                      data={confirmInvoiceData.items}
                      highlightOnHover
                      pagination
                      paginationServer
                      paginationTotalRows={confirmInvoiceData.totalCount}
                      paginationPerPage={countPerPage}
                      touchScrollEnabled={true}
                      paginationComponentOptions={{
                        noRowsPerPage: true,
                      }}
                      onChangePage={(page) => setConfirmPage(page)}
                      customStyles={customStyles}
                      noHeader={true}
                    />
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

export default ConfirmationList;
