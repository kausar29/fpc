import React, { useState, useEffect, useContext } from "react";
import Grid from "@material-ui/core/Grid";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { useForm, Controller } from "react-hook-form";
import ToastLoad from "src/reusable/ToastLoad";
import moment from "moment";
import LoaderBar from "src/reusable/LoaderBar";
import Select from "react-select";
import DataTable from "react-data-table-component";
import $ from "jquery";
import GlobalValue from "src/GlobalValue";
function LocationAssignList() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);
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

  const [invoiceData, setInvoiceData] = useState({});
  const [lockerInvoiceData, setLockerInvoiceData] = useState({});
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");

  const [page, setPage] = useState(1);
  const [lockerPage, setLockerPage] = useState(1);
  const [categoryData, setCategoryData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState({
    value: 0,
    label: "",
  });
  const countPerPage = 10;

  // useEffect(() => {
  //   let left = $(document).scrollLeft();
  //   let top = $(document).scrollTop();
  //   loadCategoryOptions();
  //   loadInvoiceOptions();
  //   loadLockerInvoiceOptions();

  //   $(document).scrollLeft(left);
  //   $(document).scrollTop(top);
  // },[page, lockerPage] );
  useEffect(() => {
    loadCategoryOptions();
  }, []); 


  useEffect(() => {
    let left = $(document).scrollLeft();
    let top = $(document).scrollTop();
    loadInvoiceOptions();
    // Restore the scroll position
    $(document).scrollLeft(left);
    $(document).scrollTop(top);
  }, [page]); 
  
  useEffect(() => {
    let left = $(document).scrollLeft();
    let top = $(document).scrollTop();
  
    const timeoutId = setTimeout(() => {
      loadLockerInvoiceOptions();
    }, 1000); // Delay of 1 second
  
    $(document).scrollLeft(left);
    $(document).scrollTop(top);
  
    return () => clearTimeout(timeoutId); // Cleanup function to avoid memory leaks
  }, [lockerPage]);
  
  
useEffect(() => {
  const handleStorageChange = (event) => {
    if (event.key === 'locationAssigned' && event.newValue === 'true') {
      // refresh your list here
      loadInvoiceOptions(); 
      // reset flag
      localStorage.setItem('locationAssigned', 'false');
    }
  };

  window.addEventListener('storage', handleStorageChange);
  return () => {
    window.removeEventListener('storage', handleStorageChange);
  };
}, [page]); 

  

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );
  const loadInvoiceOptions = async () => {
    /// debugger; 
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    debugger  
    await instance
      .post(
        "fsm_transaction/gettrndelivery/?param2=" + // error is Generated from this 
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
  const loadCategoryOptions = () => {
    instance
      .post(
        `common/getdropdownpermitcalltype/fsm_item_groups/${globalValue.userid}/1`
      )
      .then((res) => {
        setCategoryData(res.data.res);
      });
  };
  const loadLockerInvoiceOptions = () => {
    setTimeout(() => {
      var data = {
        skip: (lockerPage - 1) * countPerPage + 1,
        take: lockerPage * countPerPage,
      };
       //debugger
      instance
        .post(
          "fsm_transaction/gettrndelivery/?param2=" + 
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
      name: "Set Location",
      sortable: false,
      center: true,
      width: "150px",
      selector: (row) => (
        //  <div className="pull-right">
        //  <ul className="list-inline m-0">
        //  <li className="list-inline-item" style={{margin:"0px"}}>
        <button
          className={"btn btn-red btn-sm rounded-0"}
          style={{
            fontSize: "12px",
            color: "white",
            fontWeight: "bold",
            paddingLeft: "4px",
            paddingRight: "0px",
          }}
          onClick={() => handleView(row)}
          type="button"
          data-toggle="tooltip"
          data-placement="top"
          title="View Details"
        >
          {" "}
          Set Location <i className="fa fa-map-marker-alt"></i>
        </button>
        //      </li>
        //      </ul>
        //  </div>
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
      name: "Locker Number",
      selector: "deliverypoint",
      style: { backgroundColor: "#64c785", color: "#fff", fontWeight: "bold" },
      width: "140px",
      center: true,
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
      name: "Confirm Date",
      selector: (row) =>
        row.confirmdate ? moment(row.confirmdate).format("DD-MM-yyyy") : "",
      center: true,
      width: "100px",
      sortable: true,
    },
    //    {
    //     name: "Delivery Date",
    //     selector:row => row.deliverydate? (moment(row.deliverydate).format("DD-MM-yyyy")):'',
    //     center:true,
    //     sortable: true,
    //    },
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
      width: "130px",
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
      name: "Locker Number",
      selector: "deliverypoint",
      style: { backgroundColor: "#c34f4f", color: "#fff", fontWeight: "bold" },
      width: "140px",
      center: true,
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
      name: "Confirm Date",
      selector: (row) =>
        row.confirmdate ? moment(row.confirmdate).format("DD-MM-yyyy") : "",
      center: true,
      width: "100px",
      sortable: true,
    },
    //    {
    //     name: "Delivery Date",
    //     selector:row => row.deliverydate? (moment(row.deliverydate).format("DD-MM-yyyy")):'',
    //     center:true,
    //     sortable: true,
    //    },
    {
      name: "Discount",
      selector: "discountamount",
      right: true,
      width: "70px",
      sortable: true,
    },
    {
      name: "Total Amount",
      selector: "totalamount",
      right: true,
      width: "70px",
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

  const handleView = (row) => {
    debugger;
    const id = row.id;
    // history.push({
    //   pathname: "/fairshop/delivery/view-locationassign/" + id,
    // });
    const url = `/#/fairshop/delivery/view-locationassign/${id}`;
    window.open(url, "_blank");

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
                    <div className="col-lg-3 text-right">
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
                    <div className="col-lg-3 text-right">
                      <label
                        className="control-label"
                        style={{ paddingTop: "5px", color: "white" }}
                      >
                        To Date:{" "}
                      </label>
                    </div>
                    <div className="col-lg-6">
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
                      setTimeout(() => {
                        loadLockerInvoiceOptions();
                      }, 1000); // Calls after 1 second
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

export default LocationAssignList;
