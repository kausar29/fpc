import React, { useEffect, useState, useContext, Fragment } from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import DataTable from "react-data-table-component";
import moment from "moment";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import { Modal, Button } from 'react-bootstrap';
import $ from "jquery";

function StockInventoryList() {
  const globalValue = useContext(GlobalValue);
  const [showModal, setShowModal] = useState(false);

  const [selectedSplitItem, setSelectedSplitItem] = useState({}); 
  const [groupItemList, setGroupItemList] = useState( []); 
  

  const numberStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    padding: "5px",
    textAlign: "right",
  };

  const history = useHistory();

  const [storeData, setStoreData] = useState([]);
  const [selectedStore, setSelectedStore] = useState({ value: 0, label: "" });

  const AddNew = (x) => {
    history.push("/fairshop/stockinventory/create-stockinventory/" + x);
  };
  const SalesQuanityFn = () => {
    history.push("/fairshop/stockinventory/set-stocklimit");
  };

  // ---------------------------------------
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const [stockInventorys, setStockInventorys] = useState({});
  const [stockWaitingInventorys, setStockWaitingInventorys] = useState([]);
  const [checkbox, setcheckbox] = useState(false);
  const [pramsNumber, setPramsNumber] = useState("0");
  const [page, setPage] = useState(1);

  const countPerPage = 20;

  const Search = (e) => {
    var param = $("#search").val() === undefined ? "" : $("#search").val();
    e.preventDefault();
    setPramsNumber(param);
    loadStockInventoryOptions(param, checkbox, selectedStore.value);
  };

  useEffect(() => {
    let left = $(document).scrollLeft();
    let top = $(document).scrollTop();

    loadStoreOptions();
    //debugger;
    loadStockInventoryOptions(pramsNumber, checkbox, selectedStore.value);

    $(document).scrollLeft(left);
    $(document).scrollTop(top);
  }, [page]);

  const { control } = useForm({
    mode: "onTouched",
    //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false })
  });
  const loadStoreOptions = () => {
    //debugger
    instance
      .post(`common/getfsmcommonselectbyhierarchy/Store/-1/0/0/`)
      .then((res) => {
        setStoreData(res.data.res);
        // console.log(res.data.res);
      });
  };
  const loadStockInventoryOptions = async (x, y, z) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    //debugger;
    await instance
      .post(
        "fsm_stockinventory/getall/?param1=" +
          x +
          "&param2=" +
          y +
          "&param3=" +
          z,
        data
      )
      .then((res) => {
        setStockInventorys({});
        setStockInventorys(res.data.res);
      })
      .catch((err) => {
        setStockInventorys({});
      });
    await instance
      .post("fsm_stockinventory/waitingstockinventory/" + x)
      .then((res) => {
        setStockWaitingInventorys(res.data.res);
      });
  };

  const SalesBalancingFn = async () => {
    var data = {
      id: 3,
      completed: 0,
    };
    var fdata = { ...data, ...globalValue };
    // debugger
    await instance
      .post("fsm_stockinventory/resetoversellingquantity", fdata)
      .then((res) => {
        res.data.res.id == 1
          ? toast.success(res.data.res.result)
          : toast.warning(res.data.res.result);
        loadStockInventoryOptions(pramsNumber, checkbox, selectedStore.value);
      });
  };

  const CopyGeneralInventoryFn = async () => {
    await instance
      .post(
        "fsm_stockinventory/copytogeneralinventorystock/" + globalValue.userid
      )
      .then((res) => {
        res.data.res.id == 1
          ? toast.success(res.data.res.result)
          : toast.warning(res.data.res.result);
        loadStockInventoryOptions(pramsNumber, checkbox, selectedStore.value);
      });
  };

  const handleApproved = (row) => {
  console.log(row); 

    //debugger;
    if (row.lastsalesrate > 0 && row.lastsalesqty > 0)
      // {itemid}/{quantity}/{userid}/{adloginid}/{salesrate}/{localrate} 
      instance
        .post(
          "fsm_stockinventory/waitingstockapproved/" +
            row.itemid +
            "/" +
            row.lastqty + 
            "/" +
            row.storeid + 
            "/" +
            globalValue.userid +
            "/" +
            globalValue.adloginid +
            "/" +
            row.lastsalesrate +
            "/" +
            row.lastsalesqty 
        )
        .then((res) => {
          res.data.res.id === 11
            ? toast.success(
                'This  item "' + row.itemname + '" has been approved!!'
              )
            : toast.warning(res.data.res.result);
          loadStockInventoryOptions(pramsNumber, checkbox, selectedStore.value);
        });
  };


  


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

  const columns = [
    {
      name: "SL",
      width: "4%",
      cell: (row, index) => index + 1,
      right: true,
    },

    {
      name: "Item",
      width: "23%",
      style: (row) => ({
        backgroundColor: row.inventoryid == 0 ? "#fff" : "#64c785",
        fontWeight: "bold",
      }),
      //style:{backgroundColor:"#64c785",color:"#fff",fontWeight:"bold"},
      selector: "itemname",
      sortable: true,
    },
    {
      name: "Item Code",
      width: "8%",
      selector: "itemcode",
      center: true,
      sortable: true,
    },
    {
      name: "Item BarCode",
      width: "7%",
      selector: "barcode",
      center: true,
      sortable: true,
    },
    {
      name: "Item Unit",
      selector: "mesurementunitname",
      width: "5%",
      left: true,
      sortable: true,
    },
    {
      name: "Last Purchase Rate",
      width: "5%",
      style: (row) => ({
        backgroundColor: row.inventoryid == 0 ? "#fff" : "#64c785",
        fontWeight: "bold",
      }),
      selector: "purchaserate",
      right: true,
      sortable: true,
    },
    {
      name: "Last Purchase Qty",
      width: "5%",
      style: (row) => ({
        backgroundColor: row.inventoryid == 0 ? "#fff" : "#64c785",
        fontWeight: "bold",
      }),
      selector: "lastqty",
      right: true,
      sortable: true,
    },
    {
      name: "Purchase Amount",
      width: "8%",
      style: (row) => ({
        backgroundColor: row.inventoryid == 0 ? "#fff" : "#64c785",
        fontWeight: "bold",
      }),
      selector: "purchaseamount",
      right: true,
      sortable: true,
    },
    {
      name: "Last Purchase Date",
      width: "7%",
      style: (row) => ({
        backgroundColor: row.inventoryid == 0 ? "#fff" : "#64c785",
        fontWeight: "bold",
      }),
      selector: (row) => moment(row.transactiondate).format("DD-MM-yyyy"),
      center: true,
      sortable: true,
    },
    {
      name: "Today Sales Rate",
      width: "5%",
      selector: "lastsalesrate",
      right: true,
      sortable: true,
    },
    {
      name: "Today Sales Qty",
      width: "5%",
      selector: "todaysaleqty",
      right: true,
      sortable: true,
    },
    {
      name: "Today Total Sale", 
      width: "5%",
      selector: "todaytotalsale",
      right: true,
      sortable: true,
    },
    // {
    //   name: "Today Sales qty",
    //   width: "5%",
    //   selector: "lastsalesqty",
    //   right: true,
    //   sortable: true,
    // },
    // {
    //   name: "Today Sales Amount",
    //   width: "5%",
    //   selector: "salesamount",
    //   right: true,
    //   sortable: true,
    // },
    {
      name: "Today Stock Quantity",
      width: "5%",
      selector: "quantity",
      right: true,
      sortable: true,
      style: (row) => ({
        backgroundColor:  "yellow",
        fontWeight: "bold",
      }),
    },
    {
      name: "Today Stock Balance",
      width: "8%",
      selector: "balance",
      right: true,
      sortable: true,
    },
  ];
  const columnsInv = [
    {
      name: "SL",
      width: "3%",
      cell: (row, index) => index + 1,
      right: true,
    },

    {
      name: "Item",
      width: "25%",
      selector: "itemname",
      sortable: true,
    },
    {
      name: "Item Code",
      width: "7%",
      selector: "itemcode",
      center: true,
      sortable: true,
    },
    {
      name: "Item Unit",
      selector: "mesurementunitname",
      width: "7%",
      left: true,
      sortable: true,
    },
    {
      name: "Purchase Date",
      width: "8%",
      selector: (row) => moment(row.transactiondate).format("DD-MM-yyyy"),
      center: true,
      sortable: true,
    },
    {
      name: "Unit Price",
      width: "7%",
      selector: "purchaserate",
      right: true,
      sortable: true,
    },
    {
      name: "Stock Qty",
      width: "7%",
      selector: "lastqty",
      right: true,
      sortable: true,
    },
    {
      name: "Total Amount",
      selector: "purchaseamount",
      width: "8%",
      right: true,
      sortable: true,
      cell: row => (row.lastqty * row.purchaserate || 0).toFixed(0), // Dynamic calculation
    },
    {
      name: "Sales Rate",
      width: "8%",
      right: true,
      sortable: true,
      selector: (props) => {
        return (
          <input
            type="float"
            style={numberStyle}
            id="lastsalesrate"
            defaultValue={props.lastsalesrate}
            key={props.id}
            min="0"
            onChange={(e) => {
              stockWaitingInventorys.filter(
                (f) => f.itemid === props.itemid && f.storeid === props.storeid  
              )[0].lastsalesrate = e.target.value;
            }}
          />
        );
      },
    },
    {
      name: "Local Rate",
      width: "8%",
      //selector: "lastsalesqty",
      right: true,
      sortable: true,
      selector: (props) => {
        return (
          <input
            type="float"
            style={numberStyle}
            id="lastsalesqty"
            defaultValue={props.lastsalesqty}
            key={props.id}
            min="0"
            onChange={(e) => {
              stockWaitingInventorys.filter(
                (f) => f.itemid === props.itemid && f.storeid === props.storeid 
              )[0].lastsalesqty = e.target.value;
            }}
          />
        );
      },
    },
    {
      name: "Approved / Split Qty",
      width: "12%",
      center: true,
      selector: (
        row //row.lastsalesrate>0 &&row.lastsalesqty>0?
      ) => (
        <div className="pull-right">
        <ul className="list-inline m-0">
          {/* Approved Button */}
          <li className="list-inline-item">
            <button
              className="btn btn-success  rounded-0"
              onClick={() => handleApproved(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Approve"
            >
              <i className="fa fa-check"></i>
            </button>
          </li>
           {
              row.groupItemIds.length>0  && <li className="list-inline-item">
              <button
                className="btn btn-primary  rounded-0"
                onClick={() => handleSplitQty(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Split Qty"
              > <i className="fa fa-fw fa-pencil-square-o"></i>   
                {/* <i className="fa fa-clone"></i> */}
              </button>
            </li> 
          }
      
        </ul>
      </div>
    ), //:(''),
    },
  ];

  const handleSplitQty = async (row) => {
    await instance
      .post("fsm_stockinventory/WaitingGroupItemList/" + row.groupItemIds) 
      .then((res) => {
       console.log(res); 
       setGroupItemList(res.data.res);   
       setShowModal(true);
       setSelectedSplitItem(row) ; 
      
      }); 
    console.log("Splitting quantity for row:", row); 
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedSplitItem({}) ; 
  };

  const handleInputChange = (itemid, fieldName, value) => {
    setGroupItemList((prevList) =>
      prevList.map((item) =>
        item.itemid === itemid
          ? {
              ...item,
              [fieldName]:value,  
              actualQty: fieldName === "quantity" ? parseInt(value / item.weight) : item.actualQty, 
            }
          : item
      )
    );
  };

  const handleSave = () => {
    let isValid = false; 
    let errorMessage = "";
  
    for (let item of groupItemList) {
      if (item.quantity > 0 && item.salesRate > 0 && item.localRate > 0) {
        isValid = true; 
        break;
      }
    }
    if (!isValid) {
      errorMessage = "At least one row must have all fields (Quantity, Sales Rate, and Local Rate) filled.";
      toast.warning(errorMessage); 
      return;
    }
    for (let item of groupItemList) {
      if (item.quantity > 0) {
        if (item.salesRate <= 0 || item.localRate <= 0) {
          isValid = false;
          errorMessage = `Row with Item ID ${item.itemid} has Quantity filled but Sales Rate or Local Rate is missing.`;
          break;
        }
      }
    }
    if (!isValid) {
      toast.warning(errorMessage);  
      return;
    }

    const totalQty = groupItemList.reduce((sum, item) => sum + item.quantity, 0) ; 

if(totalQty>selectedSplitItem.lastqty){
  toast.warning("Total quantity exceeded item quantity. Limit To =  "+  selectedSplitItem.lastqty );   
  return;
}


    const createNewArray = () => {
      const newArray = groupItemList
        .filter(item => item.quantity > 0) 
        .map(item => ({
          itemid: item.itemid,
          storeid: item.storeid,
          quantity: item.actualQty,  
          weight: item.weight,
          actualQty:  item.actualQty * item.weight, 
          salesRate: item.salesRate,
          localRate: item.localRate,
        }));
      return newArray;
    };
    const newArray = createNewArray();

  instance
    .post( "fsm_stockinventory/WaitingStockSpilit/"+ globalValue.userid + "/" 
      + globalValue.adloginid+ "/" 
      + selectedSplitItem.itemid + "/" 
      + selectedSplitItem.purchaserate
      + "/" 
      + selectedSplitItem.storeid 
      , newArray) 
    .then((res) => {
      console.log(res); 
      if(res.data.res.result.id === 11){  
           toast.success( 'This  item  has been approved!!');
          setShowModal(false);
      }else{
        toast.warning(res.data.res.result.result);
      }
      loadStockInventoryOptions(pramsNumber, checkbox, selectedStore.value);
    });  



  };
  
  

  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="row">
          <div className="col-md-8">
            <div style={{ paddingTop: "4px", width: "20%", float: "left" }}>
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
                      onChange(
                        (val.value, val.label),
                        setSelectedStore({
                          label: val.label,
                          value: val.value,
                        }),
                        loadStockInventoryOptions(
                          pramsNumber,
                          checkbox,
                          val.value
                        )
                      );
                    }}
                    value={{
                      label: selectedStore.label ? selectedStore.label : "",
                      value: selectedStore.value ? selectedStore.value : "",
                    }}
                  />
                )}
                // rules={{ required: "Please Select" }}
              />
            </div>
            <div style={{ width: "80%", float: "left" }}>
              <button
                id="btnAddNew"
                className="btn btn-primary"
                style={{
                  paddingLeft: "13px",
                  paddingBottom: "5px",
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
                type="button"
                onClick={() => AddNew(1)}
                title="Click me for stock quantity adding"
              >
                <i className="fa fa-plus-circle"></i> Add New
              </button>
              <button
                id="btnAddNew"
                className="btn btn-red"
                style={{
                  paddingLeft: "13px",
                  paddingBottom: "5px",
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
                type="button"
                onClick={() => AddNew(4)}
                title="Click me for stock quantity damage declaring"
              >
                <i className="fa fa-minus-circle"></i> Damage
              </button>

           <button
                id="btnAddNew"
                className="btn btn-primary"
                style={{
                  paddingLeft: "13px",
                  paddingBottom: "5px",
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
                type="button"
                onClick={() => AddNew(5)}
                title="Click me for stock quantity damage declaring"
              >
                <i className="fa fa-minus-circle"></i> Transfer
              </button>


              <button
                id="btnAddNew"
                className="btn btn-primary"
                style={{
                  paddingLeft: "13px",
                  paddingBottom: "5px",
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
                type="button"
                onClick={() => SalesQuanityFn()}
                title="Click me for set sales quantity limiting"
              >
                <i className="fa fa-ban"></i> Set Limit
              </button>
              <button
                id="btnAddNew"
                className="btn btn-success"
                style={{
                  paddingLeft: "13px",
                  paddingBottom: "13px 5px 5px",
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
                type="button"
                onClick={() => SalesBalancingFn()}
                title="Click me for stock quantity balancing"
              >
                <i className="fa fa-check"></i> Balancing
              </button>
              <button
                id="btnAddNew"
                className="btn btn-primary"
                style={{
                  paddingLeft: "13px",
                  paddingBottom: "13px 5px 5px",
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
                type="button"
                onClick={() => CopyGeneralInventoryFn()}
                title="Adding stock from general inventory"
              >
                <i className="fa fa-plus-circle"></i> From Inventory
              </button>
              {/* </div>
            <div className="col-md-2"> */}
              <input
                type="checkbox"
                name="includingemployee"
                onChange={(e) => {
                  setcheckbox(e.target.checked);
                  loadStockInventoryOptions(
                    pramsNumber,
                    e.target.checked,
                    selectedStore.value
                  );
                }}
                defaultChecked={checkbox}
                style={{
                  marginTop: "12px",
                  marginRight: "10px",
                  marginLeft: "20px",
                }}
              />{" "}
              Is Real Stock
            </div>
          </div>
          <div className="col-md-4">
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
        {stockInventorys.items ? (
          <DataTable
            title="Stock Inventory List"
            columns={columns}
            data={stockInventorys.items}
            highlightOnHover
            pagination
            paginationServer
            paginationTotalRows={stockInventorys.totalCount}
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
        {stockWaitingInventorys.length > 0 ? (
          <h2
            style={{
              backgroundColor: "#4285f4",
              padding: "10px 20px",
              color: "#ffffff",
              fontWeight: "bold",
              marginTop: "10px",
              marginBottom: "-18px",
              borderRadius: "5px 5px 0px 0px",
            }}
          >
            General Inventory Waiting Item List
          </h2>
        ) : (
          ""
        )}
        <br />
        {stockWaitingInventorys.length > 0 ? (
          <DataTable
            title="Stock Inventory List"
            columns={columnsInv}
            data={stockWaitingInventorys}
            highlightOnHover
            pagination
            paginationServer
            paginationTotalRows={stockWaitingInventorys.length}
            //  paginationPerPage={countPerPage}
            // touchScrollEnabled={true}
            paginationComponentOptions={{
              noRowsPerPage: true,
            }}
            // onChangePage={(page) => setPage(page)}
            customStyles={customStyles}
            noHeader={true}
          />
        ) : (
          ""
        )}
        <br />


        <Modal show={showModal} onHide={handleClose} dialogClassName="modal-lg">
        <Modal.Header closeButton>
          <Modal.Title>Spilit Product</Modal.Title>
        </Modal.Header>
        <Modal.Body>

          <div style={{width:"100%"}}>
            <div style={{display:"flex", fontSize:"14px"}}>
              <span>
                Selected Item: 
              </span>
              <span  style={{ fontWeight:"bold", padding:"0px 8px"}}>
               {selectedSplitItem.itemname +' ('+ selectedSplitItem.itemcode +')'} 
              </span>
            </div>
            <div style={{display:"flex", fontSize:"14px"}}>
              <span>
                Waiting Qty: 
              </span>
              <span  style={{ fontWeight:"bold", padding:"0px 8px"}}>
               {selectedSplitItem.lastqty} {selectedSplitItem.mesurementunitname}
              </span>
            </div>
            <div style={{display:"flex", fontSize:"14px"}}>
              <span>
                Unit Price: 
              </span>
              <span  style={{ fontWeight:"bold", padding:"0px 8px"}}>
               {selectedSplitItem.purchaserate} 
              </span>
            </div>
          </div>
          <br></br>
     
            <table  border="1" style={{width:"100%"}} cellPadding={5} >
              <thead>
                <tr style={{background:"rgb(60, 141, 188)", color:"white", fontSize:"14px" , fontWeight:"bold"}}>
                  <th  style={{ fontSize:"13px" , fontWeight:"bold"}}>Sl</th>
                  <th  style={{ fontSize:"13px" , fontWeight:"bold"}}>Item Description</th>
                  <th  style={{ fontSize:"13px" , fontWeight:"bold", width:"100px"}}>Quantity</th>
                  <th  style={{ fontSize:"13px" , fontWeight:"bold", width:"70px"}}>Weight</th>
                  <th  style={{ fontSize:"13px" , fontWeight:"bold", width:"100px"}}>Actualy Qty</th> 
                  <th  style={{ fontSize:"13px" , fontWeight:"bold", width:"100px"}}>Sales Rate</th>
                  <th  style={{ fontSize:"13px" , fontWeight:"bold", width:"100px"}}>Local Rate</th>
                </tr>
              </thead>
              <tbody>
              {groupItemList.map((item, index) => (
          <tr key={item.itemid}>
            <td style={{ fontSize: "14px", fontWeight: "bold", textAlign: "center" }}>{index + 1}</td>
            <td style={{ fontSize: "14px", fontWeight: "500" }}>{`${item.itemname} (${item.itemcode})`}</td>
            <td>
              <input
                type="number"
                name={`quantity_${item.itemid}`}
                value={item.quantity>0?item.quantity:''}
                onChange={(e) => handleInputChange(item.itemid, "quantity", parseFloat(e.target.value) || 0)}
                placeholder="0"
                style={{ width: "100%", fontSize: "14px" }}
              />
            </td>
            <td style={{ fontSize: "14px", fontWeight: "500", textAlign: "center" }}> / {item.weight}</td>
            <td>
              <input
                type="number"
                name={`actualQty_${item.itemid}`}
                value={item.actualQty>0?item.actualQty:''}
                disabled
                placeholder="0"
                style={{ width: "100%", fontSize: "14px" }}
              />
            </td>
            <td>
              <input
                type="number"
                name={`salesRate_${item.itemid}`}
                value={item.salesRate>0?item.salesRate:''}
                onChange={(e) => handleInputChange(item.itemid, "salesRate", parseFloat(e.target.value) || 0)}
                placeholder="0"
                style={{ width: "100%", fontSize: "14px" }}
              />
            </td>
            <td>
              <input
                type="number"
                name={`localRate_${item.itemid}`}
                value={item.localRate >0?item.localRate:''}
                onChange={(e) => handleInputChange(item.itemid, "localRate", parseFloat(e.target.value) || 0)}
                placeholder="0"
                style={{ width: "100%", fontSize: "14px" }}
              />
            </td>
          </tr>
      
        ))}
        <tr style={{  textAlign:"right",  border:"none"}}>
          <td style={{ fontSize: "14px", fontWeight: "500", textAlign:"right" }} colSpan={2}>Total</td>
          <td  colSpan={5} style={{ fontSize: "14px", fontWeight: "500", textAlign:"left" }}>{groupItemList.reduce((sum, item) => sum + item.quantity, 0)}</td>
          
        </tr>
              </tbody>
            </table>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={handleClose}>
            Close
          </Button>
            <Button variant="success" onClick={handleSave}>  
                Save
            </Button>
        </Modal.Footer>
      </Modal>
      </div>
    </Fragment>
  );
}

export default StockInventoryList;
