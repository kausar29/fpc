import React, { useContext, useEffect, useState, useRef } from "react";
import {
  CInputGroup,
  CInputGroupPrepend,
  CInputGroupText,
  CInput,
} from "@coreui/react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import moment from "moment";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import { confirmAlert } from "react-confirm-alert";
import tableIcons from "src/views/table_mui/TableMui";
import $ from "jquery";
import {CheckBalance} from "src/CommonFunction";

function RequisitionView() {
  const history = useHistory();
  const nodeRef = useRef(null);
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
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
  const globalValue = useContext(GlobalValue);
  const [isReadOnly, setIsReadOnly] = useState(true);
  // const [categoryData, setCategoryData] = useState([]);
  //const [selectedCategory, setSelectedCategory] = useState({ value: 0, label: ""});
  const [itemData, setItemData] = useState([]);
  const [selectedItem, setSelectedItem] = useState({
    value: 0,
    label: "",
    description: "",
    itemcode: "",
    barcode: "",
    weight: 0,
    isNotBalaceReduce:0
  });
  const [quantity, setQuantity] = useState(0);

  const [salesRateData, setSalesRateData] = useState({
    id: 0,
    rate: 0,
    localrate: 0,
    description: "",
    discount: 0,
    quantity: 0,
    limitqty:0
  });
  const [showInputField, setShowInputField] = useState(0);
  const [editdata, seteditdata] = useState(null);
  const [salesItemList, setSalesItemList] = useState([]);
  const [grandTotal, setGrandTotal] = useState(0);
  //const [mobileNumber, setMobileNumber] = useState("");
  const [address, setAddress] = useState("");
  const [currentBalance, setcurrentBalance] = useState(0);

  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();
  const { register, control, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver({ stripUnknown: true, abortEarly: false }),
  });

  useEffect(() => {
    let left = $(document).scrollLeft();
    let top = $(document).scrollTop();

    GetByID();
    $(document).scrollLeft(left);
    $(document).scrollTop(top);
  }, []);

  const GetByID = async () => {
    const result = await instance.post(`fsm_transaction/getbyid/${Id}`);
    //debugger;
    // setShowInputField(
    //   result.data.res.approval>0 || result.data.res.completed > 0  ? 1 : 0
    // );
    setShowInputField(
      result.data.res.confirmby === 0  ? 0 : 1 
    );

    //setShowInputField(0);
    //setStoreId(result.data.res.storeid)
    seteditdata(result.data.res);
    setSalesItemList(result.data.res.dataList);
    setGrandTotal(result.data.res.totalamount);
    //setMobileNumber(result.data.res.mobilenumber);
    setAddress(result.data.res.address);
    setQuantity(0);
    // loadCategoryOptions();
    //setSelectedCategory({ value: result.data.res.itemgroupid, label: result.data.res.itemgroupname});
    loadItemOptions(
      result.data.res.storeid,
      result.data.res.membershipid,
      result.data.res.itemgroupid
    );
    setcurrentBalance(result.data.res.balance); 
  };

  // const loadCategoryOptions = () => {
  //     if(showInputField===0){
  //     instance
  //     .post(`common/getdropdownpermitcalltype/fsm_item_groups/${globalValue.userid}`)
  //     .then((res) => { setCategoryData(res.data.res);});
  //     }
  // }
  const loadItemOptions = (x, y, z) => {
    if (showInputField === 0)
      instance
        .post(`common/getfsmcommondropdownitems/${z}/${x}/0/${y}`)
        .then((res) => {
          setItemData(res.data.res);
        });
  };
  const loadSalesRateOptions = (x) => {
    instance
      .post(
        `fsm_transaction/getsalesratebymember/${x}/${editdata.storeid}/${editdata.membershipid}`
      )
      .then((res) => {
        setSalesRateData(res.data.res);
        //setQuantity(res.data.res.quantity == 1 ? 1 : 0);
        setQuantity(res.data.res.limitqty > 0 ? res.data.res.quantity : 0);
      });
  };

  const columns = [
    {
      title: "SL",
      field: "id",
      filtering: false,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      align: "center",
    },

    {
      title: "Item Description",
      field: "itemdescription",
      filtering: true,
      align: "left",
      width: "50%",
    },
    {
      title: "Unit Price",
      field: "salerate",
      filtering: true,
      align: "center",
    },
    {
      title: "Quantity",
      field: "quantity",
      filtering: true,
      render: (props) => {
        return showInputField === 0 ? (
          <input
          disabled
            type="text"
            style={numberStyle}
            //style={{textAlign:"right"}}
            center={true}
            id="quantity"
            defaultValue={props.quantity}
            key={props.id}
            min="0"
            onChange={(e) => { UpdateItemQuantityFn(e, e.target.value, props.itemid);}}
          />
        ) : (
          props.quantity
        );
      },
      align: "right",
    },
    {
      title: "Package Weight",
      field: "weightremarks",
      filtering: true,
      align: "left",
    },
    {
      title: "Discount",
      field: "discountamount",
      align: "right",
      filtering: true,
    },
    {
      title: "Amount",
      field: "amount",
      filtering: true,
      align: "right",
    },
    {
      title: "Action",
      filtering: false,
      align: "center",
      render: (row) => (
        <ul className="list-inline m-0">
          {showInputField === 0 ? (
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
          ) : (
            <i className="fa fa-check"></i>
          )}
        </ul>
      ),
    },
  ];

  const addItem = () => {
    // debugger
    if (
      salesRateData.rate != 0 &&
      quantity != 0 &&
      salesRateData.quantity >= quantity
    ) {
      let findNo = salesItemList.filter((f) => f.itemid == selectedItem.value);

      // setcurrentBalance
      var newbalace = currentBalance;
      if(selectedItem.isNotBalaceReduce===0){
        var newbalace = (currentBalance - ((salesRateData.rate - salesRateData.discount) * quantity))
      }

      if(!(newbalace>=0) && selectedItem.isNotBalaceReduce===0){
        toast.warning("Add Item,you have no enough balance!!.");
      }

      else if (findNo.length == 0 && newbalace>=0 || selectedItem.isNotBalaceReduce===0) { 
        setcurrentBalance(newbalace);

        //console.log(editdata); 
            const newItem = {
              requisitionid:editdata.id,
              storeid:editdata.storeid,
              memberid: editdata.membershipid,
              transactiontype:editdata.transactiontype,
              requisitiontype:editdata.requisitiontype, 
              id: 0,
              itemid: selectedItem.value,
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
              newtrnno:0
            }; 
       //  console.log('newItem',newItem);
        // adddata to order 
        instance.post("fsm_transaction/AddOrderItem", { ...newItem, ...globalValue })
        .then((res) => {
          console.log(res.data.res);
          if(res.data.res.referid>0){
            GetByID();
            toast.success("Add Item,"+res.data.res.result+"!!.");
          }
        else{
          toast.warning("Add Item,"+res.data.res.result+"!!.");
        }
        });

        loadGrandTotal(
          (salesRateData.rate - salesRateData.discount) * quantity
        );
        setSelectedItem({
          value: 0,
          label: "",
          description: "",
          itemcode: "",
          barcode: "",
          weight: 0,
          isNotBalaceReduce:0
        });
        setSalesRateData({
          id: 0,
          rate: 0,
          localrate: 0,
          description: "",
          discount: 0,
          quantity: 0,
          limitqty:0
        });
        setQuantity(0);
      } else
        toast.warning('This "' + selectedItem.label + '" already existed !!');
    } else toast.warning("Please, checking your stock quantity!!");
  };




  const UpdateItemQuantityFn = async (e, val, id) => {
    if (val > 0) {
      instance
        .post(
          `fsm_transaction/getquantitybymember/${id}/${editdata.storeid}/${editdata.membershipid}`
        )
        .then((res) => {
          debugger;
          let findNo = salesItemList.filter((f) => f.itemid === id)[0];
          //if (res.data.res + findNo.quantity >= val) 
          if ((res.data.res.limitqty>0?res.data.res.limitqty==val?1:0:1)==1 
              && (res.data.res.quantity+(findNo.newtrnno==0?0:findNo.quantity)) >= val)
          {
            findNo.quantity = val;
            var oldTk = findNo.amount;
            findNo.discountamount = findNo.discount * findNo.quantity;
            findNo.amount =
              (findNo.salerate - findNo.discount) * findNo.quantity;
            loadGrandTotal(findNo.amount - oldTk);
          } 
          else {
              e.target.value = findNo.quantity;
              toast.warning("Please, checking your stock quantity!!");
            }
        });
    }
  };

  const loadGrandTotal = (x) => {
    var gTk = grandTotal + x;
    setGrandTotal(gTk);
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
                deleteItem(row);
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

  const deleteItem = (row)=>{
    const newItem = {
      requisitionid:editdata.id,
      id: row.id,
      storeid:editdata.storeid, 
      memberid: editdata.membershipid
    };
    //console.log(newItem); 
        instance.post("fsm_transaction/DeleteOrderItem", { ...newItem, ...globalValue })
        .then((res) => {
          console.log(res.data.res);
          if(res.data.res.referid>0){
            GetByID();
            toast.success("Delete Item,"+res.data.res.result+"!!.");
          }
        else{
          toast.warning("Delete Item,"+res.data.res.result+"!!.");
        }
        });
    // setSalesItemList((c) =>
    //   salesItemList.filter((f) => f.itemid !== row.itemid)
    // );
  }



  const handleMasterDelete = async () => {
    instance
      .post("fsm_transaction/gettrninvoicestatuschanged", { ...{
        id: editdata.id,
        completed: 2,
      }, ...globalValue })
      .then((res) =>  { backToList(); });
  };



//   const invoiceUpdateFn = async () => {
//     //debugger;

// console.log(salesItemList);

// parameterList.Add(new SqlParameter("@SaveOption", saveoption)); 
// parameterList.Add(new SqlParameter("@UserId", _dataValue.userid));
// parameterList.Add(new SqlParameter("@Id", _dataValue.id));
// parameterList.Add(new SqlParameter("@ItemId", _dataValue.itemid));
// parameterList.Add(new SqlParameter("@ItemDescription", _dataValue.itemdescription));
// parameterList.Add(new SqlParameter("@Rate", _dataValue.salerate));
// parameterList.Add(new SqlParameter("@LocalRate", _dataValue.localrate));
// parameterList.Add(new SqlParameter("@DiscountAmount", _dataValue.discountamount));
// parameterList.Add(new SqlParameter("@DistributedQty", _dataValue.quantity));
// parameterList.Add(new SqlParameter("@RequestedQty", _dataValue.requestedqty));
// parameterList.Add(new SqlParameter("@StoreId", _dataValue.storeid));
// parameterList.Add(new SqlParameter("@MemberShipId", _dataValue.memberid));
// parameterList.Add(new SqlParameter("@TransactionTypeId", _dataValue.transactiontype));



//     if (salesItemList.length > 0 && editdata.id > 0) {
//       var data = {
//         id: editdata.id,
//         memberid: editdata.membershipid,
//         transactiontype: editdata.transactiontype,
//         requistiontype: editdata.requistiontype,
//         transactiondate: editdata.transactiondate,
//         mobilenumber: editdata.mobilenumber,
//         address: address,
//         totalamount: grandTotal,
//         paidamount: 0,
//         dueamount: grandTotal,
//         storeid: editdata.storeid,
//         completed: 0,
//         adminyesno: 0,
//         DataList: salesItemList,
//       };
//     //   instance.post("fsm_transaction/createupdate", { ...data, ...globalValue })
//     //   .then((res) => { backToList(); });
//      }
//   };

  return (
    <div>
      <ToastLoad />
      {editdata?.id > 0 ? (
        <div id="accordion">
          <div className="card-body">
            <div className="row">
              <div className="form-group col-md-4">
                {showInputField === 0 ? (
                  <div
                    className="row"
                    style={{
                      backgroundColor: "#006880",
                      paddingTop: "10px",
                      paddingBottom: "2px",
                    }}
                  >
                    <div className="form-group col-md-12">
                      {/* <form onSubmit={handleSubmit(addItem)} autoComplete="off"> */}
                      <div className="row">
                        <div className="form-group col-md-12">
                          <div
                            className="form-horizontal"
                            style={{ padding: "20px 20px 5px" }}
                          >
                            {/* <div className="row form-group">
                                                                <label className="col-md-4 control-label required" style={{color:"white"}}>Select Category : </label>
                                                                <div className="col-md-8">
                                                                    <Controller control={control}
                                                                                name="categoryid"
                                                                                render={({ onChange })=>(
                                                                                <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                                                        options={categoryData ? categoryData : []}
                                                                                        onChange={(val) => { 
                                                                                            if(salesItemList.length==0)
                                                                                            {
                                                                                                onChange((val.value, val.label),
                                                                                                setSelectedCategory({ label: val.label, value: val.value}));
                                                                                            }
                                                                                        }}
                                                                                        value={{ label: selectedCategory.label ? selectedCategory.label : "", value: selectedCategory.value ? selectedCategory.value : 0 }}
                                                                                    />
                                                                                    )}
                                                                            // rules={{ required: "Please Select" }}
                                                                            />
                                                                </div>
                                                                                </div>*/}

                            <div className="row form-group">
                              <label
                                className="col-md-4 control-label required"
                                style={{ color: "white" }}
                              >
                                Select Item :{" "}
                              </label>
                              <div className="col-md-8">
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
                                          setQuantity(0),
                                          setSelectedItem({
                                            value: val.value,
                                            label: val.label,
                                            description: val.description,
                                            itemcode: val.code,
                                            barcode: val.barcode,
                                            weight: val.weight,
                                            isNotBalaceReduce:val.isNotBalaceReduce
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
                                    />
                                  )}
                                  //  rules={{ required: "Please Select" }}
                                />
                              </div>
                            </div>

                            <div className="row form-group">
                              <label
                                className="col-md-4 control-label required"
                                style={{ color: "white" }}
                              >
                                Quantity :{" "}
                              </label>
                              <CInputGroup className="col-md-8">
                                <CInput
                                  type="number"
                                  readOnly={salesRateData.limitqty==0?false:true}
                                  style={{ height: "30px" }}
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
                                    Qty:{salesRateData.quantity}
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
                            {/* <div className="row form-group">
                                                                <label className="col-md-3 control-label required" style={{color:"white"}}>Quantity : </label>
                                                                <div className="col-md-9">
                                                                    <input type="number" style={inputStyle} min="0" step="1" onChange={(e)=>{setQuantity(e.target.value); }} value={qantity} ref={register} />
                                                                </div>
                                                            </div> */}
                            <div className="row form-group">
                              <div className="col-md-12">
                                <button
                                  type="submit"
                                  className="btn btn-primary pull-right"
                                  data-toggle="tooltip"
                                  title="Add Item"
                                  onClick={addItem}
                                >
                                  <i className="fa fa-plus-circle"></i> Add
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* </form>                         */}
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
                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label"
                        style={{ color: "white" }}
                      >
                        Invoice Number :{" "}
                      </label>
                      <label
                        className="col-md-8 control-label"
                        style={{ color: "white" }}
                      >
                        {editdata.invoicenumber}{" "}
                      </label>
                    </div>
                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label"
                        style={{ color: "white" }}
                      >
                        Member ID :{" "}
                      </label>
                      <label
                        className="col-md-8 control-label"
                        style={{ color: "white" }}
                      >
                        {editdata.membershipno}{" "}
                      </label>
                    </div>
                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label"
                        style={{ color: "white" }}
                      >
                        Employee Id :{" "}
                      </label>
                      <label
                        className="col-md-8 control-label"
                        style={{ color: "white" }}
                      >
                        {editdata.empcode}{" "}
                      </label>
                    </div>

                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label"
                        style={{ color: "white" }}
                      >
                        Member Name :{" "}
                      </label>
                      <label
                        className="col-md-8 control-label"
                        style={{ color: "white" }}
                      >
                        {editdata.membername}{" "}
                      </label>
                    </div>
                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label"
                        style={{ color: "white" }}
                      >
                        Mobile Number :{" "}
                      </label>
                      <label
                        className="col-md-8 control-label"
                        style={{ color: "white" }}
                      >
                        {editdata.mobilenumber}
                      </label>
                    </div>
                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label"
                        style={{ color: "white" }}
                      >
                        Member Address :{" "}
                      </label>
                      <label
                        className="col-md-8 control-label"
                        style={{ color: "white" }}
                      >
                        {editdata.address}
                      </label>
                      {/* {showInputField===0?(<div className="col-md-8">
                                                                            <input type="text" style={inputStyle}  onChange={(e)=>{setAddress(e.target.value);}} defaultValue={address} />
                                                                        </div>)
                                                                    :(<label className="col-md-8 control-label" style={{color:"white"}}>{editdata.address}</label>) 
                                                }    */}
                    </div>
                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label"
                        style={{ color: "white" }}
                      >
                        Transaction Date :{" "}
                      </label>
                      <label
                        className="col-md-8 control-label"
                        style={{ color: "white" }}
                      >
                        {moment(editdata.transactiondate).format("DD-MM-yyyy")}{" "}
                      </label>
                    </div>
                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label"
                        style={{ color: "white" }}
                      >
                        Delivery Date :{" "}
                      </label>
                      <label
                        className="col-md-8 control-label"
                        style={{ color: "white" }}
                      >
                        {editdata.deliverydate
                          ? moment(editdata.deliverydate).format("DD-MM-yyyy")
                          : ""}{" "}
                      </label>
                    </div>
                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label"
                        style={{ color: "white" }}
                      >
                        Confirm Date :{" "}
                      </label>
                      <label
                        className="col-md-8 control-label"
                        style={{ color: "white" }}
                      >
                        {editdata.confirmdate
                          ? moment(editdata.confirmdate).format("DD-MM-yyyy")
                          : ""}{" "}
                      </label>
                    </div>
                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label"
                        style={{ color: "white" }}
                      >
                        Payment Mode :{" "}
                      </label>
                      <label
                        className="col-md-8 control-label"
                        style={{ color: "white" }}
                      >
                        {editdata.paymentmode}{" "}
                      </label>
                    </div>
                    <div className="row form-group">
                      <label
                        className="col-md-4 control-label"
                        style={{ color: "white" }}
                      >
                        Available Balance :{" "}
                      </label>
                      <label
                        className="col-md-8 control-label"
                        style={{ color: "white" }}
                      >
                        {currentBalance}{" "}
                      </label>
                    </div>
                  </div>
                </div>

                {showInputField === 0 ? (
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
                                type="button"
                                onClick={handleMasterDelete}
                                className="btn btn-danger"
                                data-toggle="tooltip"
                                data-placement="delete"
                                title="Delete"
                              >
                                Delele <i className="fa fa-trash"> </i>
                              </button>
                            </li>
                            {/* <li className="list-inline-item pull-right">
                              <button
                                type="submit"
                                className="btn btn-success"
                                data-toggle="tooltip"
                                data-placement="top"
                                title="Save"
                                onClick={invoiceUpdateFn}
                              >
                                <i className="fa fa-floppy-o"></i> Update
                                Requisition
                              </button>
                            </li> */}
                          </ul>
                        </div>
                      </div>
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
                  }}
                >
                  <div className="form-group col-md-12">
                    <div
                      className="row form-group"
                      style={{ marginBottom: "0px" }}
                    >
                      <div className="col-md-12">
                        <ul
                          className="list-inline m-0"
                          style={{ textAlign: "center" }}
                        >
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
                  </div>
                </div>
              </div>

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
                        {editdata.completed == 1
                          ? editdata.transactiontype == 3
                            ? "Return "
                            : "Delivered "
                          : editdata.completed == 2
                          ? "Rejected "
                          : "Waiting "}
                        Item List
                      </h2>
                        {
                            editdata.currentStatus &&  
                            <div style={{textAlign:"center"}}> <p style={{color:"black", margin:"auto", fontWeight:"bold"}}>{editdata.currentStatus}</p>
                            </div>
                        }
                  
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
                      padding: "15px 15px 10px",
                    }}
                  >
                    <div
                      className="col-md-12"
                      style={{
                        color: "white",
                        fontWeight: "bold",
                        textAlign: "right",
                      }}
                    >
                      Grand Total :{" "}
                      <label style={{ width: "150px" }}>{grandTotal}</label>
                    </div>
                    <div
                      className="col-md-12"
                      style={{
                        color: "white",
                        fontWeight: "bold",
                        textAlign: "right",
                      }}
                    >
                      Total Processing Cost :{" "}
                      <label style={{ width: "150px" }}>
                        {editdata.processingcost}
                      </label>
                    </div>
                  </div>

                  <div
                    className="row"
                    style={{
                      backgroundColor: "#00c851",
                      marginTop: "10px",
                      padding: "15px 15px 10px",
                    }}
                  >
                    <div
                      className="col-md-12"
                      style={{
                        color: "#000",
                        fontWeight: "bold",
                        textAlign: "right",
                      }}
                    >
                      Net Payable Amount :{" "}
                      <label style={{ width: "150px" }}>
                        {editdata.processingcost + grandTotal}
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <LoaderBar />
      )}
    </div>
  );
}

export default RequisitionView;
