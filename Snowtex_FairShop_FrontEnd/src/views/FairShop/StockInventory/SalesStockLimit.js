import React, { useContext, useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import moment from "moment";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import $ from "jquery";

function SalesStockLimit() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);

  useEffect(() => {
    debugger;

    let left = $(document).scrollLeft();
    let top = $(document).scrollTop();
    var dat = loadItemOptions();
    var data = loadStoreOptions();
    var data1 = loadLocationMappingOptions();
    var data2 = getSalesQtyLimitList();

    $(document).scrollLeft(left);
    $(document).scrollTop(top);
  }, []);
  const history = useHistory();
  const [storeData, setStoreData] = useState([]);
  const [selectedStore, setSelectedStore] = useState({ value: 0, label: "" });

  const [itemData, setItemData] = useState([]);
  const [selectedItem, setSelectedItem] = useState({ value: 0, label: "" });

  const [LocationMappingData, setLocationMappingData] = useState([]);
  const [selectedLocationmapping, setSelectedlocationmapping] = useState({
    value: 0,
    label: "",
  });
  const [quantity, setQuantity] = useState(0);
  const [id, setId] = useState(0);
  const [remarks, SetRemarks] = useState("");

  //list view ------------------------------------------------
  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px", // override the row height
      },
    },
    headCells: {
      style: {
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
    cells: {
      style: {
        fontSize: "13px",
        //paddingLeft: '0 8px',
      },
    },
  };

  // ---------------------------------------
  const [salesQtyLimits, setSalesQtyLimits] = useState({});
  const [page, setPage] = useState(1);

  const countPerPage = 30;

  const Search = (e) => {
    var param = $("#search").val() === undefined ? 0 : $("#search").val();
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    console.log(param);
    debugger;
    instance
      .post("fsm_stockinventory/QTYLTGetGrid/?param1=" + param, data)
      .then((res) => {
        setSalesQtyLimits(res.data.res);
      })
      .catch((err) => {
        setSalesQtyLimits({});
      });
  };

  const getSalesQtyLimitList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // console.log(data)
    //debugger;
    await instance
      .post("fsm_stockinventory/QTYLTGetGrid", data)
      .then((res) => {
        debugger;
        setSalesQtyLimits(res.data.res);
        //console.log(res.data.res);
      })
      .catch((err) => {
        setSalesQtyLimits({});
      });
  };
  const columns = [
    {
      name: "SL",
      width: "3%",
      cell: (row, index) => index + 1,
      right: true,
    },

    {
      name: "Item",
      width: "30%",
      selector: "itemname",
      sortable: true,
    },
    {
      name: "Store",
      selector: "storename",
      sortable: true,
      center: true,
    },
    {
      name: "Mapping Name",
      selector: "locationname",
      sortable: true,
      center: true,
    },

    {
      name: "Effective Date",
      width: "8%",
      selector: (row) => moment(row.effectivedate).format("DD-MM-yyyy"),
      sortable: true,
      center: true,
    },
    {
      name: "Limited Quantity",
      selector: "quantity",
      width: "5%",
      sortable: true,
      right: true,
    },
    {
      name: "Remarks",
      width: "10%",
      selector: "comments",
      sortable: false,
    },
    {
      name: "Action",
      width: "5%",
      center: true,
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                className="btn btn-success btn-sm rounded-0"
                onClick={() => handleEdit(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Edit"
              >
                <i className="fa fa-edit"></i>
              </button>
            </li>
          </ul>
        </div>
      ),
    },
  ];

  const handleEdit = (row) => {
    instance.post(`fsm_stockinventory/QTYLTGetByID/${row.id}`).then((res) => {
      setSelectedItem({
        label: res.data.res.itemname,
        value: res.data.res.itemid,
      });
      setSelectedStore({
        label: res.data.res.storename,
        value: res.data.res.storeid,
      });
      setSelectedlocationmapping({
        label: res.data.res.locationname,
        value: res.data.res.locationmappingid,
      });
      setId(res.data.res.id);
      setQuantity(res.data.res.quantity);
      SetRemarks(res.data.res.comments);
    });
  };
  // list view---------------------------------------------------
  const loadStoreOptions = () => {
    debugger;
    instance
      .post(`common/getfsmcommonselectbyhierarchy/Store/-1/0/0/`)
      .then((res) => {
        debugger;
        setStoreData(res.data.res);
        // console.log(res.data.res);
      });
  };

  const loadItemOptions = () => {
    debugger;
    instance
      .post(`common/getfsmcommonselectbyhierarchy/Item/-1/0/0`)
      .then((res) => {
        debugger;
        setItemData(res.data.res);
      });
  };
  const loadLocationMappingOptions = () => {
    debugger;
    instance
      .post(`common/getfsmcommonselectbyhierarchy/Location Mapping/-1/0/0/`)
      .then((res) => {
        debugger;
        setLocationMappingData(res.data.res);
        // console.log(res.data.res);
      });
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    itemid: Yup.string().required("Item Name is required"),
    storeid: Yup.string(),
    locationmappingid: Yup.string(),
  });
  function resetForm(e) {
    getSalesQtyLimitList();
    setSelectedStore({ value: 0, label: "" });
    setSelectedItem({ value: 0, label: "" });
    setSelectedlocationmapping({ value: 0, label: "" });
    setId(0);
    setQuantity(0);
    SetRemarks("");
    reset();
  }
  const backToList = () => {
    history.goBack();
    reset();
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const onSubmit = async (data) => {
  
      data.id = id;
      data.quantity = quantity;
      data.comments = remarks;
      data.active = 1;
      data.ssogno = 0;
      data.isopening = 1;
      data.salesamount = 0;
      data.lastsalesrate = 0;
      data.transactiontypeid = 0;
      data.transactiondate = new Date();
      data.lastqty = 0;
      data.balance = 0;
      data.itemid = selectedItem.value;
      data.storeid = selectedStore.value;
      data.locationmappingid = selectedLocationmapping.value;
      var fdata = { ...data, ...globalValue };

      await instance
        .post("fsm_stockinventory/setsalesquantitylimit", JSON.stringify(fdata))
        .then((res) => {
          if (res.data.res.id === 1 || res.data.res.id === 2) {
            toast.success(res.data.res.result);
            resetForm();
          } else toast.warning(res.data.res.result);
        })
        .catch((error) => console.log(error));

  };

  return (
    <div>
      <ToastLoad />
      <div id="accordion">
        <div className="card-body">
          <div className="row">
            <div className="form-group col-md-6">
              <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
                <div className="row ">
                  <div className="col-md-12">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-3  control-label required">
                          Item:
                        </label>
                        <div className="col-md-8">
                          <Controller
                            control={control}
                            name="itemid"
                            defaultValue={selectedItem.value}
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
                                      label: val.label,
                                      value: val.value,
                                    })
                                  );
                                }}
                                value={{
                                  label: selectedItem.label
                                    ? selectedItem.label
                                    : "",
                                  value: selectedItem.value
                                    ? selectedItem.value
                                    : "",
                                }}
                              />
                            )}
                            rules={{ required: "Please Select" }}
                          />
                        </div>
                      </div>

                      <div className="row form-group">
                        <label className="col-md-3  control-label">
                          Store:
                        </label>
                        <div className="col-md-8">
                          <Controller
                            control={control}
                            name="storeid"
                            defaultValue={selectedStore.value}
                            render={({ onChange }) => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={storeData ? storeData : []}
                                onChange={(val) => {
                                  onChange(
                                    (val.value, val.label),
                                    setSelectedStore({
                                      label: val.label,
                                      value: val.value,
                                    })
                                  );
                                }}
                                value={{
                                  label: selectedStore.label
                                    ? selectedStore.label
                                    : "",
                                  value: selectedStore.value
                                    ? selectedStore.value
                                    : "",
                                }}
                              />
                            )}
                          />
                        </div>
                      </div>

                      <div className="row form-group">
                        <label className="col-md-3  control-label">
                          Location Mapping:
                        </label>
                        <div className="col-md-8">
                          <Controller
                            control={control}
                            name="locationmappingid"
                            defaultValue={selectedLocationmapping.value}
                            render={({ onChange }) => (
                              <Select
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    zIndex: 9999,
                                  }),
                                }}
                                options={
                                  LocationMappingData ? LocationMappingData : []
                                }
                                onChange={(val) => {
                                  onChange(
                                    (val.value, val.label),
                                    setSelectedlocationmapping({
                                      label: val.label,
                                      value: val.value,
                                    })
                                  );
                                }}
                                value={{
                                  label: selectedLocationmapping.label
                                    ? selectedLocationmapping.label
                                    : "",
                                  value: selectedLocationmapping.value
                                    ? selectedLocationmapping.value
                                    : "",
                                }}
                              />
                            )}
                          />
                        </div>
                      </div>

                      <div className="row form-group">
                        <label className="col-md-3  control-label required">
                          Limit Quantity:
                        </label>
                        <div className="col-md-8 ">
                          <input
                            type="number"
                            style={inputStyle}
                            value={quantity}
                            onChange={(e) => {
                              setQuantity(e.target.value);
                            }}
                          />
                        </div>
                      </div>

                      <div className="row form-group">
                        <label className="col-md-3  control-label">
                          Remarks:
                        </label>
                        <div className="col-md-8 ">
                          <input
                            type="text"
                            style={inputStyle}
                            value={remarks}
                            onChange={(e) => {
                              SetRemarks(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row form-group">
                  <div className="col-lg-12">
                    <ul className="list-inline m-0 pull-right">
                      <li className="list-inline-item">
                        <button
                          type="submit"
                          className="btn btn-primary"
                          data-toggle="tooltip"
                          data-placement="top"
                          title="Save"
                        >
                          <i className="fa fa-floppy-o"></i> Save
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
                      <li className="list-inline-item">
                        <button
                          type="button"
                          onClick={backToList}
                          className="btn btn-info"
                          data-toggle="tooltip"
                          data-placement="Back"
                          title="Close"
                        >
                          <i className="fa fa-arrow-left"> </i> Back
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="form-group col-md-12 bg bg-info">
              <div className="GridDiv" id="GridDiv">
                <div className="row">
                  <div className="col-md-8 offset-sm-4 ">
                    <ul className="list-inline m-0 float-right">
                      <li className="list-inline-item">
                        <label>Item Name / Code / Barcode:</label>
                      </li>
                      <li className="list-inline-item">
                        <input
                          type="text"
                          className="form-control p-4"
                          style={inputStyle}
                          id="search"
                          name="Search"
                          placeholder="Search  here...!!!"
                        />
                      </li>
                      <li className="list-inline-item ">
                        <button
                          type="button"
                          className="btn btn-info"
                          onClick={Search}
                          data-toggle="tooltip"
                          data-placement="Search"
                          title="Search"
                        >
                          <i className="fa fa-search"></i>
                        </button>
                      </li>
                    </ul>
                  </div>
                  <div className="col-md-2"></div>
                </div>
                <br />
                {salesQtyLimits.items ? (
                  <DataTable
                    title="Sales Rate List"
                    columns={columns}
                    data={salesQtyLimits.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={salesQtyLimits.totalCount}
                    paginationPerPage={countPerPage}
                    // touchScrollEnabled={true}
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SalesStockLimit;
