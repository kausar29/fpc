import React, { useState, useEffect, useContext } from "react";
import Grid from "@material-ui/core/Grid";
import { useForm, Controller } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import ToastLoad from "src/reusable/ToastLoad";
import moment from "moment";
import LoaderBar from "src/reusable/LoaderBar";
import Select from "react-select";
import DataTable from "react-data-table-component";
import $ from "jquery";
import GlobalValue from "src/GlobalValue";

function PackagingList() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const [categoryData, setCategoryData] = useState([]);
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
  const [selectedCategory, setSelectedCategory] = useState({
    value: 0,
    label: "",
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );
  const globalValue = useContext(GlobalValue);
  const loadCategoryOptions = () => {
    instance
      .post(
        `common/getdropdownpermitcalltype/fsm_item_groups/${globalValue.userid}/1`
      )
      .then((res) => {
        setCategoryData(res.data.res);
      });
  };

  const [invoiceData, setInvoiceData] = useState({});
  const [lockerInvoiceData, setLockerInvoiceData] = useState({});
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");

  const [page, setPage] = useState(1);
  const [lockerPage, setLockerPage] = useState(1);
  const countPerPage = 10;

  useEffect(() => {
    let left = $(document).scrollLeft();
    let top = $(document).scrollTop();
    loadCategoryOptions();
    loadInvoiceOptions();
    loadLockerInvoiceOptions();

    $(document).scrollLeft(left);
    $(document).scrollTop(top);
  }, [page, lockerPage]);

  const loadInvoiceOptions = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    //debugger;
    await instance
      .post(
        "fsm_transaction/gettrnpackaging/?param2=" +
          fromDate +
          "&param3=" +
          toDate +
          "&param4=" +
          invoiceNumber +
          "&param8=" +
          selectedCategory.value +
          "&param5=2&param10=0",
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

  const loadLockerInvoiceOptions = () => {
    setTimeout(() => {
      var data = {
        skip: (lockerPage - 1) * countPerPage + 1,
        take: lockerPage * countPerPage,
      };
      // debugger
      instance
        .post(
          "fsm_transaction/gettrnpackaging/?param2=" +
            fromDate +
            "&param3=" +
            toDate +
            "&param4=" +
            invoiceNumber +
            "&param5=2&param10=1",
          data
        )
        .then((res) => {
          //debugger;
          setLockerInvoiceData(res.data.res);
        })
        .catch((err) => {
          setLockerInvoiceData({});
        });
    }, 1000);
  };

  const columnInvs = [
    {
      name: "SL",
      width: "50px",
      cell: (row, index) => index + 1,
      right: true,
    },
    {
      name: "Set Location",
      sortable: false,
      center: true,
      width: "160px",
      selector: (row) => (
        <button
          className={"btn btn-info btn-sm rounded-0"}
          style={{
            fontSize: "12px",
            color: "white",
            fontWeight: "bold",
            borderRadius: "5px",
          }}
          onClick={() => handleView(row)}
          type="button"
          data-toggle="tooltip"
          data-placement="top"
          title="Set Packaging Cost"
        >
          {" "}
          Set Cost <i className="fa fa-edit"></i>
        </button>
      ),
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
      width: "150px",
      sortable: true,
    },
    {
      name: "Payable Amount",
      selector: "dueamount",
      right: true,
      sortable: true,
    },
    {
      name: "Processing Cost",
      selector: "processingcost",
      right: true,
      sortable: true,
    },
    {
      name: "Net Payable Amount",
      cell: (row) => row.dueamount + row.processingcost,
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

  const columnLockerInvs = [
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
      width: "150px",
      selector: (row) => (
        <button
          className={"btn btn-info btn-sm rounded-0"}
          style={{ fontSize: "12px", fontWeight: "bold" }}
          onClick={() => handleView(row)}
          type="button"
          data-toggle="tooltip"
          data-placement="top"
          title="View Details"
        >
          {" "}
          View <i className="fa fa-eye"></i>
        </button>
      ),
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
      width: "150px",
      sortable: true,
    },
    {
      name: "Payable Amount",
      selector: "dueamount",
      right: true,
      sortable: true,
    },
    {
      name: "Processing Cost",
      selector: "processingcost",
      right: true,
      sortable: true,
    },
    {
      name: "Net Payable Amount",
      cell: (row) => row.dueamount + row.processingcost,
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

  const handleView = (row) => {
    debugger;
    const id = row.id;
    history.push({
      pathname: "/fairshop/delivery/view-packaging/" + id,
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
                    <div className="col-lg-6">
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
                    <div className="col-lg-4 text-right">
                      <label
                        className="control-label"
                        style={{ paddingTop: "5px", color: "white" }}
                      >
                        From Date:{" "}
                      </label>
                    </div>
                    <div className="col-lg-6">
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
                    <div className="col-lg-4 text-right">
                      <label
                        className="control-label"
                        style={{ paddingTop: "5px", color: "white" }}
                      >
                        To Date:{" "}
                      </label>
                    </div>
                    <div className="col-lg-5">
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
                    <div className="col-lg-6">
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
                      loadInvoiceOptions();
                      loadLockerInvoiceOptions();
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
                      columns={columnLockerInvs}
                      data={lockerInvoiceData.items}
                      highlightOnHover
                      pagination
                      paginationServer
                      paginationTotalRows={lockerInvoiceData.totalCount}
                      paginationPerPage={countPerPage}
                      touchScrollEnabled={true}
                      paginationComponentOptions={{
                        noRowsPerPage: true,
                      }}
                      onChangePage={(page) => setLockerPage(page)}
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

export default PackagingList;
