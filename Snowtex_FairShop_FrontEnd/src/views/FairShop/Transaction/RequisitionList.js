import React, {
  useState,
  useEffect,
  useCallback,
  useContext,
  useRef,
} from "react";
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
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import * as Yup from "yup";
import moment from "moment";
import Select from "react-select";
import {CheckBalance} from "src/CommonFunction";
import LoaderBar from "src/reusable/LoaderBar";
import { useTheme } from "@material-ui/core/styles";
import DataTable from "react-data-table-component";
import { Button, Modal, Header, Form, Card, Row, Col } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import $ from "jquery";
import axios from "axios";
import { Link } from 'react-router-dom';
//require("../FairShop/styles.css");
import MonthCarousel from "./MonthCarousel"; 


const Carosaldata = [ 
  {
    YearValue: 2025,
    January: 2028,
    February: 750,
    March: 2681,
    April: 3495,
    May: 2138,
    June: 3037,
    July: 564,
    August: 1749,
    September: null,
    October: null,
    November: null,
    December: null,
  },
  {
    YearValue: 2024,
    January: null,
    February: null,
    March: null,
    April: null,
    May: null,
    June: null,
    July: 2917,
    August: 3066,
    September: 910,
    October: 2059,
    November: 2871,
    December: 1944,
  },
];


function RequisitionList() {
  const history = useHistory();
  const nodeRef = useRef(null);
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const inputOtpStyle = {
    width: "60px",
    height: "40px",
    textAlign: "center",
    fontSize: "15px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    margin: "5px",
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

  //const [otp, setOtp] = useState();
  const [timer, setTimer] = useState(0);
  const timeOutCallback = useCallback(() => {
    setTimer((currTimer) => currTimer - 1);
    //console.log(timer);
    // console.log((otpNbrOne+otpNbrTwo+otpNbrThree+otpNbrFive+otpNbrSix))
    //if(otpNbrExist==(otpNbrOne+otpNbrTwo+otpNbrThree+otpNbrFive+otpNbrSix))
    // console.log('ok');
  }, []);
  const modalOtpClose = () => setOtpShow(false);
  const [otpShow, setOtpShow] = useState(false);
  const [otpNbrOne, setOtpNbrOne] = useState("");
  const [otpNbrTwo, setOtpNbrTwo] = useState("");
  const [otpNbrThree, setOtpNbrThree] = useState("");
  const [otpNbrFour, setOtpNbrFour] = useState("");
  const [otpNbrFive, setOtpNbrFive] = useState("");
  const [otpNbrSix, setOtpNbrSix] = useState("");
  const [otpNbrExist, setOtpNbrExist] = useState("");
  const [otpNbrReferId, setOtpNbrReferId] = useState("");
  const [otpNbrResend, setOtpNbrResend] = useState(1);

  const [orderSubmitYesNo, setOrderSubmitYesNo] = useState(0);
  const [toDayOrderYesNo, setToDayOrderYesNo] = useState(0);
  const [invoiceData, setInvoiceData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState({
    value: 0,
    label: "",
  });
  const [itemData, setItemData] = useState([]);
  const [selectedItem, setSelectedItem] = useState({
    value: 0,
    label: "",
    description: "",
    itemcode: "",
    barcode: "",
    weight: 0,
    maxOrderQty:0,
    groupItemIds:'',
    alreadyOrderedQty:0 ,
    isNotBalaceReduce:0 
  });
  const [quantity, setQuantity] = useState(0);

  function barcodeAutoFocus(x) {
    document.getElementById(x)?.focus();
  }

  const [salesRateData, setSalesRateData] = useState({
    id: 0,
    rate: 0,
    localrate: 0,
    description: "",
    discount: 0,
    quantity: 0,
    limitqty:0
  });
  const [salesItemList, setSalesItemList] = useState([]);
  const [grandTotal, setGrandTotal] = useState(0);
  const [paidAmount, setPaidAmount] = useState(0);
  const [dueAmount, setDueAmount] = useState(0);

  const [memberId, setMemberId] = useState(-1);
  const [memberShipNo, setMemberShipNo] = useState("");
  const [empcode, setEmpcode] = useState(""); 
  const [memberName, setMemberName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [address, setAddress] = useState("");
  const [memberType, setMemberType] = useState(0);
  const [memberBalance, setMemberBalance] = useState(0);
  const [currentBalance, setcurrentBalance] = useState(0);
  const [benefit, setBenefit] = useState({}); 

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [availableOrderTime, SetAvailableOrderTime] = useState(""); 
  const [currentStyle, setCurrentStyle] = useState({
    backgroundColor: 'rgb(203, 0, 64)', // Initial background color (class-1)
  }); 

  //const [value, setValue] = React.useState(0);
  const [page, setPage] = useState(1);
  const countPerPage = 10;
  const storeId = 3;

  useEffect(() => {
    let left = $(document).scrollLeft();
    let top = $(document).scrollTop();
    loadCategoryOptions();
    onLoadPageFunction();
    timer > 0 && setTimeout(timeOutCallback, 1000);
    $(document).scrollLeft(left);
    $(document).scrollTop(top);
    // const intervalId = setInterval(() => {
    //   setCurrentStyle((prevStyle) => ({
    //     backgroundColor: prevStyle.backgroundColor === 'rgb(203, 0, 64)' 
    //       ? 'rgb(250, 61, 121)' 
    //       : 'rgb(203, 0, 64)',  
    //   }));
    // }, 1000); 
    // return () => clearInterval(intervalId);
  }, [page, timer, timeOutCallback]);



  const resetTimer = () => {
    if (otpNbrResend < 4) {
      if (!timer) {
        instance
          .post(`fsm_transaction/getotp/${mobileNumber}/${globalValue.userid}/${grandTotal}`)
          .then((res) => {
            if (res.data.res.id == 1) {
              setOtpShow(true);

              //console.log(res.data.res.result);

              setOtpNbrExist(res.data.res.result);
              setOtpNbrReferId(res.data.res.referid);
              setOtpNbrResend((t) => t + 1);
              //console.log(otpNbrResend);
              setTimer(120);
              setOtpNbrOne("");
              setOtpNbrTwo("");
              setOtpNbrThree("");
              setOtpNbrFour("");
              setOtpNbrFive("");
              setOtpNbrSix("");
            } else toast.warning(res.data.res.result);
            //window.location.reload();
          });
      }
    } else toast.warning("Please, checking your mobile number!!");
  };

  const onLoadPageFunction = () => {
    const key = 'membershipno';
    // Remove if it exists
    if (localStorage.getItem(key) !== null) {
      localStorage.removeItem(key);
    }
    
    if (orderSubmitYesNo == 0)
      instance
        .post(
          `fsm_transaction/getmembershipinformation/0/${globalValue.userid}`
        )
        .then((res) => {
          //debugger;
           console.log(res.data);
          setMemberId(res.data.res.id == 0 ? -1 : res.data.res.id);
          setMobileNumber(res.data.res.mobilenumber);
          setAddress(res.data.res.address);
          setMemberName(res.data.res.membername);
          setMemberType(res.data.res.membertype);
          setMemberBalance(res.data.res.balance); 
          setcurrentBalance(res.data.res.balance);
           
          setMemberShipNo(res.data.res.membershipno);
          setEmpcode(res.data.res.employeeid)
          //loadItemOptions(res.data.res.id);
          SetAvailableOrderTime(res.data.res.availableOrderTime); 

          loadInvoiceOptions(res.data.res.id == 0 ? -1 : res.data.res.id);

          if (res?.data?.res?.comments) {
            const parsed = JSON.parse(res.data.res.comments);
            console.log(parsed); 
            setBenefit(parsed);
          }
          localStorage.setItem( key, JSON.stringify(res.data.res));    
        });
  };

  const loadCategoryOptions = () => {
    instance
      .post(
        `common/getdropdownpermitcalltype/fsm_item_groups/${globalValue.userid}/0`
      )
      .then((res) => {
        setCategoryData(res.data.res);
      });
  };

  const loadInvoiceOptions = async (x) => {
    x = x === 0 ? -1 : x;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
   // debugger;
    await instance
      .post(
        "fsm_transaction/getallinvoiceno/?param1=" +
          x +
          "&param2=" +
          fromDate +
          "&param3=" +
          toDate +
          "&param4=" +
          invoiceNumber,
        data
      )
      .then((res) => {
        setInvoiceData(res.data.res);
        //console.log(res.data.res.totalData);
      })
      .catch((err) => {
        setInvoiceData({});
      });
  };

  const loadItemOptions = (x) => {
    setQuantity(0);
    setSelectedItem({
      value: 0,
      label: "",
      description: "",
      itemcode: "",
      barcode: "",
      weight: 0,
      maxOrderQty:0,
      groupItemIds:'',
      alreadyOrderedQty:0,
      isNotBalaceReduce:0,
      mainurl:"" 
    });
    instance.post(`fsm_transaction/gettransaction_checking_bymember/${memberId}/${x}/0`).then((ltm) => 
      {
        //debugger
        if(ltm.data.res==0)
        {
          instance.post(`common/getfsmcommondropdownitems/${x}/${storeId}/0/${memberId}`)
            .then((res) => {setItemData(res.data.res);});
        }
        else{
          setItemData([]);
          setSelectedCategory({ value: 0,  label: ""});
          toast.warning('Today this order existed !!');
        }
      });
  }

  const loadSalesRateOptions = (x) => {
    instance
      .post(`fsm_transaction/getsalesratebymember/${x}/${storeId}/${memberId}`)
      .then((res) => {
        //debugger;
       // console.log(res.data.res);
        setSalesRateData(res.data.res);
        // setQuantity(res.data.res.quantity == 1 ? 1 : 0);
        setQuantity(res.data.res.limitqty > 0 ? res.data.res.quantity : 0);
        //setIsReadOnly(res.data.res.limitqty > 0 ? true : false);
      });
  };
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
            onChange={(e) => { UpdateItemQuantityFn(e, e.target.value, props.itemid);}}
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
      center: true,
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
      width: "130px",
      center: true,
      sortable: true,
    },
    {
      name: "Employee ID",
      selector: "empcode",
      width:"120px",
      center:true,
      sortable: true,
    },
    // {
    //   name: "Member Name",
    //   selector: "membername",
    //   width:"250px",
    //   center:true,
    //   sortable: true,
    // },
    {
      name: "Mobile No.",
      selector: "mobilenumber",
      width: "120px",
      center: true,
      sortable: true,
    },
    {
      name: "Transaction Date",
      width: "100px",
      selector: (row) => moment(row.transactiondate).format("DD-MM-yyyy"),
      center: true,
      sortable: true,
    },
    {
      name: "Confirm Date",
      selector: (row) =>
        row.confirmdate ? moment(row.confirmdate).format("DD-MM-yyyy") : "",
      width: "100px",
      center: true,
      sortable: true,
    },
    {
      name: "Locker Number",
      selector: "deliverypoint",
      style: { backgroundColor: "#64c785", color: "#fff", fontWeight: "bold" },
      width: "130px",
      center: true,
      sortable: true,
    },
    {
      name: "Delivery Date",
      width: "100px",
      selector: (row) =>
        row.deliverydate ? moment(row.deliverydate).format("DD-MM-yyyy") : "",
      center: true,
      sortable: true,
    },
    {
      name: "Discount",
      width: "70px",
      selector: "discountamount",
      right: true,
      sortable: true,
    },
    {
      name: "Process Cost",
      width: "80px",
      selector: (row) =>
        row.processingcost > 0 ? (
          <div className="pull-right">
            <ul className="list-inline m-0">
              <li className="list-inline-item" style={{ margin: "0px" }}>
                <button
                  className="btn btn-primary btn-sm rounded-0"
                  style={{
                    fontSize: "10px",
                    color: "white",
                    fontWeight: "bold",
                  }}
                  onClick={() => handleView(row, 1)}
                  type="button"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="View Details"
                >
                  {" "}
                  {row.processingcost}
                </button>
              </li>
            </ul>
          </div>
        ) : (
          row.processingcost
        ),
      right: true,
      sortable: true,
    },
    {
      name: "Total Amount",
      width: "100px",
      selector: (row) => row.totalamount + row.processingcost,
      right: true,
      sortable: true,
    },
    {
      name: "Paid Amount",
      width: "100px",
      selector: "paidamount",
      right: true,
      sortable: true,
    },
    {
      name: "Due Amount",
      width: "100px",
      selector: (row) => row.dueamount + row.processingcost,
      right: true,
      sortable: true,
    },
    {
      name: "Payment Mode",
      selector: "paymentmode",
      center: true,
      sortable: true,
    },
    {
      name: "View",
      sortable: false,
      center: true,
      width: "170px",
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item" style={{ margin: "0px" }}>
              <button
                className={
                  row.completed == 1
                    ? row.transactiontype == 3
                      ? "btn btn-primary btn-sm rounded-0"
                      : "btn btn-success btn-sm rounded-0"
                    : row.completed == 2
                    ? "btn btn-red btn-sm rounded-0"
                    : "btn btn-warning btn-sm rounded-0"
                }
                style={{ fontSize: "10px", color: "white", fontWeight: "bold" }}
                onClick={() => handleView(row, 0)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="View Details"
              >
                {row.currentStatus} 
                {/* {row.completed == 1
                  ? row.transactiontype == 3
                    ? "Return"
                    : "Delivered"
                  : row.completed == 2
                  ? "Rejected"
                  : "Waiting"}{" "} */}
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
    setSalesItemList([]);
    setGrandTotal(0);
    setPaidAmount(0);
    setDueAmount(0);
    setQuantity(0);
    setOrderSubmitYesNo(0);
    reset();
  }

  const schema = Yup.object().shape({
    categoryid: Yup.string(),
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

  const theme = useTheme();

  const handleView = (row, x) => {
    // debugger;
    const id = row.id;
    history.push({
      pathname:
        (x == 0
          ? "/fairshop/transaction/view-requisition/"
          : "/fairshop/delivery/view-packaging/") + id,
    });
  };
  const addItem = async (x) => {
    //  debugger;
    if (
      salesRateData.rate != 0 &&
      quantity != 0 &&
      salesRateData.quantity >= quantity
    ) {
      let findNo = salesItemList.filter((f) => f.itemid == selectedItem.value);

        
      if (findNo.length == 0) {

            if(selectedItem.isNotBalaceReduce ===0){
              var balace = CheckBalance(currentBalance, ((salesRateData.rate - salesRateData.discount) * quantity) ,0 ); 
                      if(balace<0){
                        toast.warning('Balance is not available !!');
                        return ; 
                      }else{
                        setcurrentBalance(balace); 
                    }
          }


        //memberBalance  - (grandTotal+((salesRateData.rate - salesRateData.discount) * quantity))<0 
        // if(){
        //   toast.warning('Balance is not available !!');
        //   return ; 
        // } 

         //only one Group Item Allow Selected 
         if(selectedItem.maxOrderQty>0){
          const result = checkItemQty(salesItemList, selectedItem.value, quantity*selectedItem.weight); 
          if( (result + selectedItem.alreadyOrderedQty) > selectedItem.maxOrderQty ){ 
            toast.warning("You exceeded your Monthly Order limit.");  
            return ;  
          }
         }

        // Can not excess Order Limit 
        if( selectedItem.maxOrderQty> 0 && quantity*selectedItem.weight > selectedItem.maxOrderQty ){
          toast.warning("You exceeded your Monthly Order limit.");   
          return; 
        }

        //console.log("Result:", result);

        const replacementList = [
          ...salesItemList,
          {
            id: salesItemList.length + 1,
            itemid: selectedItem.value,
            barcode: x.barcode,
            itemname: selectedItem.label,
            quantity: quantity,
            isReadOnlyList: x.limitqty > 0 ? false : true,
            //measurementunit:x.quantity +" "+selectedItem.description,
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
            groupItemIds:selectedItem.groupItemIds ,
            isNotBalaceReduce: selectedItem.isNotBalaceReduce
          },
        ];
        //debugger;




        setSalesItemList(replacementList);

        console.log('salesItemList',salesItemList); 

        loadGrandTotal(
          (salesRateData.rate - salesRateData.discount) * quantity
        );
        reset();
        setSelectedItem({
          value: 0,
          label: "",
          description: "",
          itemcode: "",
          barcode: "",
          weight: 0,
          maxOrderQty:0,
          groupItemIds:'',
          alreadyOrderedQty:0,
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
          `fsm_transaction/getquantitybymember/${id}/${storeId}/${memberId}`
        )
        .then((res) => {
          //    debugger;
          let findNo = salesItemList.filter((f) => f.itemid === id)[0];
          //if ((res.data.res.limitqty>0?res.data.res.limitqty==val?1:0:res.data.res.quantity >= val?1:0)==1) 
          if ((res.data.res.limitqty>0?res.data.res.limitqty==val?1:0:1)==1 && res.data.res.quantity >= val)
          {
                var balance = currentBalance; 
              if(findNo.isNotBalaceReduce ===0){
                balance =   CheckBalance(currentBalance, ((findNo.salerate - findNo.discount) * val), (findNo.salerate - findNo.discount) * findNo.quantity); 
              }
              
              if(balance<0 && findNo.isNotBalaceReduce ===0){
                toast.warning("Balance is not available!!");
                e.target.value = findNo.quantity;
              } else if(balance>=0 || findNo.isNotBalaceReduce ===0){
                findNo.quantity = val;
                var oldTk = findNo.amount;
                findNo.discountamount = findNo.discount * findNo.quantity;
                findNo.amount = (findNo.salerate - findNo.discount) * findNo.quantity;
                loadGrandTotal(findNo.amount - oldTk);
                
                if(findNo.isNotBalaceReduce ===0){
                  setcurrentBalance(balance);
                }
                
              }
          
          } else {
            e.target.value = findNo.quantity;
            toast.warning("Please, checking your stock quantity!!");
          }
          //toast.warning('This "'+findNo.itemdescription+'" already existed !!');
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
                if(row.isNotBalaceReduce===0){
                         setcurrentBalance(currentBalance+row.amount);
                }
          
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
    barcodeAutoFocus("otpnbr1");
    if (orderSubmitYesNo == 0) {
      if (salesItemList.length > 0 && memberShipNo != "" && address != "") {
        if (mobileNumber != "" && mobileNumber.length == 11) {
          setOrderSubmitYesNo(1);
          saveInvoice();
          //resetTimer();
        } else
          toast.warning("Please contact to HR input your mobile number !!");
      } else toast.warning("Please generate your requisition item list !!");
    } else toast.warning("Already submit your order, Please wait !!");
  };

  const verifyOtp = async (x, a, b, c, d, e, f) => {
    //debugger;
    console.log("timer", timer);
    console.log("otpNbrExist", otpNbrExist);
    console.log(" a + b + c + d + e + f",  a + b + c + d + e + f);

    if (otpNbrExist != "" && otpNbrExist == a + b + c + d + e + f) {
      if (timer > 0) {
        modalOtpClose();
        // console.log('ok');
        var data = {
          id: 0,
          memberid: memberId,
          transactiontype: 2, //selectedTransaction.value,
          requistiontype: 0,
          itemgroupid: selectedCategory.value,
          transactiondate: null,
          membershipno: memberShipNo,
          mobilenumber: mobileNumber,
          membername: memberName,
          address: address,
          memberbalance: memberBalance,
          membertype: memberType,
          totalamount: grandTotal,
          paidamount: paidAmount,
          dueamount: dueAmount,
          storeid: storeId,
          locationid: 0,
          paymentmode: 0,
          completed: 0,
          adminyesno: 0,
          otpreferid: otpNbrReferId,
          DataList: salesItemList,
        };
        var fdata = { ...data, ...globalValue };
        //debugger;
        await instance
          .post("fsm_transaction/createupdate", fdata)
          .then((res) => {
            setOrderSubmitYesNo(0);
            if (res.data.res.id === 1) {
              toast.success("Requisition has been done!!");
              window.location.reload();
              /*setSalesItemList([]);
                        setGrandTotal(0); 
                        setPaidAmount(0);
                        setDueAmount(0);
                        setQuantity(0);
                        reset();
                        onLoadPageFunction();
                        */
            } else {
              toast.warning(res.data.res.result);
              if (res.data.res.id !== 10) window.location.reload();
              else {
              }
            }
          });
      } else {
        barcodeAutoFocus("otpnbr" + x);
        toast.warning("Expired your OTP, Please try to resend!!");
      }
    } else {
      barcodeAutoFocus("otpnbr" + x);
      //toast.warning('Invalid your OTP, Please check it!!');
    }
    //console.log(a+b+c+d+e+f);
  };


const saveInvoice = async () => {
  debugger;
        var data = {
          id: 0,
          memberid: memberId,
          transactiontype: 2, 
          requistiontype: 0,
          itemgroupid: selectedCategory.value,
          transactiondate: null,
          membershipno: memberShipNo,
          mobilenumber: mobileNumber,
          membername: memberName,
          address: address,
          memberbalance: memberBalance,
          membertype: memberType,
          totalamount: grandTotal,
          paidamount: paidAmount,
          dueamount: dueAmount,
          storeid: storeId,
          locationid: 0,
          paymentmode: 0,
          completed: 0,
          adminyesno: 0,
          otpreferid: 0,
          DataList: salesItemList,
        };
        var fdata = { ...data, ...globalValue };
        //debugger;
        await instance
          .post("fsm_transaction/createupdate", fdata)
          .then((res) => {
            setOrderSubmitYesNo(0);
            if (res.data.res.id === 1) {
              toast.success("Requisition has been done!!");
              window.location.reload();
            } else {
              toast.warning(res.data.res.result);
              if (res.data.res.id !== 10) window.location.reload();
              else {
              }
            }
          });
  };



//   const checkItemIdExists = (array, itemId, qty) => { 
//     const itemIdStr = itemId.toString();
//     for (const obj of array) {
//         if (obj.groupItemIds) {
//             const groupIds = obj.groupItemIds.split(',');
//             if (groupIds.includes(itemIdStr)) {
//                 console.log(`ItemId ${itemId} exists in groupItemIds: ${obj.groupItemIds}`);
//                 return true; 
//             }
//         }
//     }
//     console.log(`ItemId ${itemId} does not exist in any groupItemIds.`);
//     return false; 
// };

const checkItemQty = (array, itemId, qty) => {
  let totalQty = 0;
  array.forEach((item) => {
      const groupItemIds = item.groupItemIds.split(',').map(id => id.trim());
      if (groupItemIds.includes(itemId.toString())) {
          totalQty += item.quantity * item.weight;
      }
  }); 
   totalQty += qty;
  return totalQty > 0 ? totalQty : 0;
};





  return (
    <div>
      <ToastLoad />
      <div id="accordion">
        <div className="card-body">
          <div className="row">
            {/*<div className="form-group col-md-12" style={{ backgroundColor: "#006880", paddingTop: "10px", paddingBottom: "2px" }}>                           
                               <div className="row form-group" >
                                    <label className="col-md-2 control-label required" style={{paddingTop: "10px",color:"white"}} >Select Requisition Type : </label>
                                    <div className="col-md-4" >
                                        <Controller
                                                    control={control}
                                                    name="transactionid"
                                                    render={({ onChange }) => (
                                                        <Select
                                                            styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                            options={transactionData ? transactionData : []}
                                                            onChange={(val) => { onChange((val.value, val.label), setSelectedTransaction({ label: val.label, value: val.value})); }}
                                                            value={{ label: selectedTransaction.label ? selectedTransaction.label : "", value: selectedTransaction.value ? selectedTransaction.value : ""}}
                                                            />
                                                    )}
                                                    rules={{ required: "Please Select" }}
                                        />
                                    </div>
                                </div>                          
                                                    </div> */}

            <div className="form-group col-md-4">
              {toDayOrderYesNo == 0 ? (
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
                            <div className="row form-group">
                              <label
                                className="col-md-4 control-label required"
                                style={{ color: "white" }}
                              >
                                Select Category :{" "}
                              </label>
                              <div className="col-md-8">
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
                                        if (salesItemList.length == 0) {
                                          onChange(
                                            (val.value, val.label),
                                            setSelectedCategory({
                                              label: val.label,
                                              value: val.value,
                                            }),
                                            loadItemOptions(val.value)
                                          );
                                        }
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
                             
                                          setSelectedItem({
                                            value: val.value,
                                            label: val.label,
                                            description: val.description,
                                            itemcode: val.code,
                                            barcode: val.barcode,
                                            weight: val.weight,
                                            groupItemIds:val.groupItemIds ,
                                            maxOrderQty:val.maxOrderQty ,
                                            alreadyOrderedQty: val.alreadyOrderedQty  ,
                                            isNotBalaceReduce:val.isNotBalaceReduce ,
                                            mainurl:val.mainurl 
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
                                  // rules={{ required: "Please Select" }}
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
                         

                            <div className="row form-group">
                            <div  className="col-md-8">
                               {selectedItem.maxOrderQty>0 
                               && <p className="pull-right" 
                               style={{color:"yellow"}}>Maximum Order Qty: { selectedItem.maxOrderQty }    {selectedItem.mainurl}   (Monthly)  
                               <br>
                               </br>
                              {selectedItem.alreadyOrderedQty>0 &&  <span style={{color:"white"}}>  Already Ordered Qty: {selectedItem.alreadyOrderedQty}  {selectedItem.mainurl} </span>}     
                               </p>
                               } 
                               
                            </div>
                              <div className="col-md-4">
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
                  <div className="row form-group">
                    <label
                      className="col-md-4 control-label"
                      style={{ color: "white" }}
                    >
                      Member Ship ID :{" "}
                    </label>
                    <div className="col-md-8">
                      <input
                        type="text"
                        style={inputStyle}
                        value={memberShipNo}
                        readOnly
                      />
                    </div>
                  </div>
                  <div className="row form-group">
                    <label
                      className="col-md-4 control-label"
                      style={{ color: "white" }}
                    >
                      Employee ID :{" "}
                    </label>
                    <div className="col-md-8">
                      <input
                        type="text"
                        style={inputStyle}
                        value={empcode}
                        readOnly
                      />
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
                        value={memberName}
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
                          mobileNumber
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
                        value={address}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
              </div>
              {toDayOrderYesNo == 0 ? (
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
                              onClick={(e) => {
                                invoiceCreateFn();
                              }}
                            >
                              <i className="fa fa-floppy-o"></i> Create
                              Requisition
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                ""
              )}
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
                      Requisition Item List
                    </h2>
                    <div>
                          <div style={{
                            ...currentStyle,
                            color: 'rgb(255 243 149)',
                            fontSize: '12px',
                            padding: '1px 20px',
                            borderRadius: '3px',
                          }}
                       className="pull-right">Available Order Time:  {availableOrderTime} </div>  
                    </div>
               
                    {/* <div style={{color:"rgb(255 243 149)", fontWeight:"bold", fontSize:"12px", background:"rgb(203 0 64)", padding:"1px 20px", borderRadius:"3px"}} className="pull-right">Available Order Time:  {availableOrderTime} </div>  */}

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
                      <div className="row form-group col-md-6 pull-left" style={{ paddingLeft: "200px",paddingTop:"8px" }} >
                        <div style={{color:"white", fontSize:"15px"}}>
                        Total purchase this month: ৳ {benefit.TotalAmount} 
                        <br></br>
                        Benefit: ৳ {benefit.Benefit} 
                        <br></br>
                          Available balance: <span style={{padding:"2px 10px",
                           background:"red", 
                            color:"white", 
                            borderRadius:"10px",
                            textShadow:"0px 0px 3px black",
                            fontWeight:"500",
                             border:"1px solid white",
                            fontSize:"15px"
                            }}>{currentBalance} </span>  

                          <br></br>
                      <Link
                          to="/fairshop/transaction/add-to-cart"
                        style={{
                          textDecoration: "underline",
                          cursor: "pointer",
                          color: "yellow"
                      
                        }}
                      >
                        Click here to go to  cart page
                      </Link>
            
                           </div>
                     </div>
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
                            value={grandTotal}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                        className="col-md-12"
                        style={{
                          color: "#fffc82",
                          display: "flex",
                          gap: "20px",      
                          paddingLeft: "8px",  
                          alignItems: "center" ,
                          justifyContent:"center",
                          fontSize:"14px",
                          fontWeight:"bold"
                        }}
                      >
                        {/* <div>Total Purchase(Current Month) : ৳ {benefit.TotalAmount},</div>
                        <div>Benefit: ৳ {benefit.Benefit}</div> */}
                        {/* <div>Benefit(%) : {benefit.BenefitPercentage}.</div> */}
                  </div>


                </div>
              </div>
            </div>
          </div>
        </div>

     {/* <div style={{ padding: "0px" }}>
      <MonthCarousel data={Carosaldata} />
    </div> */}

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
                        style={inputStyle}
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
                      loadInvoiceOptions(memberId);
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
                <Modal
                  // style={{width: "90vh"}}
                  show={otpShow}
                  onHide={modalOtpClose}
                  size="lg"
                  // dialogClassName="modal-90w"
                >
                  <Modal.Header className="text-center">
                    <Modal.Title
                      style={{ fontSize: "3rem" }}
                      className="col-md-12"
                    >
                      One Time Password (OTP)
                    </Modal.Title>
                  </Modal.Header>

                  <Modal.Body>
                    <ToastLoad />
                    <div className="card">
                      <div
                        className="card-body"
                        style={{ backgroundColor: "#b6e2b6" }}
                      >
                        <div className="form-row">
                          <div
                            className="form-group col-md-12"
                            style={{ marginBottom: "0px", textAlign: "center" }}
                          >
                            <div className="row">
                              <div className="col-md-12">
                                <input
                                  type="number"
                                  style={inputOtpStyle}
                                  id="otpnbr1"
                                  name="otpNbrOne"
                                  value={otpNbrOne}
                                  onChange={(e) => {
                                    setOtpNbrOne(e.target.value);
                                    verifyOtp(
                                      2,
                                      e.target.value,
                                      otpNbrTwo,
                                      otpNbrThree,
                                      otpNbrFour,
                                      otpNbrFive,
                                      otpNbrSix
                                    );
                                  }}
                                  autoFocus={true}
                                />
                                <input
                                  type="number"
                                  style={inputOtpStyle}
                                  id="otpnbr2"
                                  name="otpNbrTwo"
                                  value={otpNbrTwo}
                                  onChange={(e) => {
                                    setOtpNbrTwo(e.target.value);
                                    verifyOtp(
                                      3,
                                      otpNbrOne,
                                      e.target.value,
                                      otpNbrThree,
                                      otpNbrFour,
                                      otpNbrFive,
                                      otpNbrSix
                                    );
                                  }}
                                  autoFocus={true}
                                />
                                <input
                                  type="number"
                                  style={inputOtpStyle}
                                  id="otpnbr3"
                                  name="otpNbrThree"
                                  value={otpNbrThree}
                                  onChange={(e) => {
                                    setOtpNbrThree(e.target.value);
                                    verifyOtp(
                                      4,
                                      otpNbrOne,
                                      otpNbrTwo,
                                      e.target.value,
                                      otpNbrFour,
                                      otpNbrFive,
                                      otpNbrSix
                                    );
                                  }}
                                  autoFocus={true}
                                />
                                <input
                                  type="number"
                                  style={inputOtpStyle}
                                  id="otpnbr4"
                                  name="otpNbrFour"
                                  value={otpNbrFour}
                                  onChange={(e) => {
                                    setOtpNbrFour(e.target.value);
                                    verifyOtp(
                                      5,
                                      otpNbrOne,
                                      otpNbrTwo,
                                      otpNbrThree,
                                      e.target.value,
                                      otpNbrFive,
                                      otpNbrSix
                                    );
                                  }}
                                  autoFocus={true}
                                />
                                <input
                                  type="number"
                                  style={inputOtpStyle}
                                  id="otpnbr5"
                                  name="otpNbrFive"
                                  value={otpNbrFive}
                                  onChange={(e) => {
                                    setOtpNbrFive(e.target.value);
                                    verifyOtp(
                                      6,
                                      otpNbrOne,
                                      otpNbrTwo,
                                      otpNbrThree,
                                      otpNbrFour,
                                      e.target.value,
                                      otpNbrSix
                                    );
                                  }}
                                  autoFocus={true}
                                />
                                <input
                                  type="number"
                                  style={inputOtpStyle}
                                  id="otpnbr6"
                                  name="otpNbrSix"
                                  value={otpNbrSix}
                                  onChange={(e) => {
                                    setOtpNbrSix(e.target.value);
                                    verifyOtp(
                                      6,
                                      otpNbrOne,
                                      otpNbrTwo,
                                      otpNbrThree,
                                      otpNbrFour,
                                      otpNbrFive,
                                      e.target.value
                                    );
                                  }}
                                  autoFocus={true}
                                />
                                <button
                                  type="submit"
                                  onClick={resetTimer}
                                  className="btn btn-info"
                                  style={{ fontSize: "12px" }}
                                  title="resend"
                                >
                                  <i className="fa fa-repeat"> </i> resend otp (
                                  {timer})
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Modal.Body>

                  <Modal.Footer>
                    <Button variant="danger" onClick={modalOtpClose}>
                      Close
                    </Button>
                  </Modal.Footer>
                </Modal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RequisitionList;
