import React, { useState, useEffect, useContext, useRef } from "react";
import { useHistory } from "react-router";
import { useForm, Controller } from "react-hook-form";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import ToastLoad from "src/reusable/ToastLoad";
import moment from "moment";
import Select from "react-select";
import $ from "jquery";
import { Modal, Button } from 'react-bootstrap'; 
import InvoiceLineChart from './InvoiceLineChart'; 
import SalesAndBenefitChart from "./SalesAndBenefitChart";

function DashboardList() {
  const history = useHistory(); 
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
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
  const labelStyle = { marginTop:"7px" };
  const globalValue = useContext(GlobalValue);
  const [page, setPage] = useState(1);
  const [confirmPage, setConfirmPage] = useState(1);
  const [activeTab, setActiveTab] = useState("home");
  const [stockBalance, setStockBalance] = useState({
    CurrentStock: 0,
    WaitingForConfirmation: 0,
    ActualStock: 0,
  }); 
  const [monthlySale, setMonthlySale] = useState({
    "MonthlySale": 0,
    "TodaySale": 0,
    "WaitingToDelivery": 0,
    "WaitingToConfirmation": 0
}); 
  const [paidAmount, setPaidAmount] = useState({
    "PaidAmount": 0,
    "UnPaidAmount": 0
}); 
  const [ invoice,  setInvoice] = useState({
    "TodayInvoice": 0,
    "MonthlyInvoice": 0
});  

// SalesBenefitSummary 
const [salesBenefit, setsalesBenefit] = useState([]); 
const [yearData, setYearData] = useState([]);
const [selectedYear, setSelectedYear] = useState({ value: new Date().getFullYear(), label: new Date().getFullYear().toString()}); 
const [storeData,setStoreData]=useState([]);
const [selectedStore, setSelectedStore] = useState({ value: 0, label: "All Store"});

const [storeData_stock,setStoreData_stock]=useState([]);
const [selectedStore_stock, setSelectedStore_stock] = useState({ value: 0, label: "All Store"});
const [inventoryStock, setInventoryStock] = useState([]); 

const [storeData_currentOrder,setStoreData_currentOrder]=useState([]);
const [selectedStore_currentOrder, setSelectedStore_currentOrder] = useState({ value: 0, label: "All Store"});
const [currentOrder, setCurrentOrder] = useState([]);  

const [storeData_itemTransfer,setStoreData_itemTransfer]=useState([]);
const [selectedStore_itemTransfer, setSelectedStore_itemTransfer] = useState({ value: 3, label: "SFPC Online(SFPC)"});
const [itemTransfer, setItemTransfer] = useState([]);  
const [showModal, setShowModal] = useState(false); 
const [itemTransferDetails, setItemTransferDetails] = useState([]);  
const [item, setItem] = useState(0);  

const [showTop100Modal, setShowTop100Modal] = useState(false);  



const [selectedOptions, setSelectedOptions] = useState([]);
const options = [
  { label: "Purchase", value: 1 },
  { label: "Sale", value: 2 },
  { label: "Sales Return", value: 3 },
  { label: "Damage", value: 4 }
];

const [unpaidPayroll, setUnpaidPayroll] = useState([]);  

const [top100Beneficiary, setTop100Beneficiary] = useState([]); 
const [top100BDetails, setTop100BeneficiaryDetails] = useState([]); 
const [selectedEmp, setSelectedEmp] = useState({});
const [orderCollection, setorderCollection] = useState([]);  
const [chartsData, setChartsData] = useState([]);  
const [benefitchartsData, setBenefitChartsData] = useState([]); 


  useEffect(() => {
// Dynamically create link elements for the stylesheets
const adminLteLink = document.createElement("link");
adminLteLink.rel = "stylesheet";
adminLteLink.href = "https://cdnjs.cloudflare.com/ajax/libs/admin-lte/2.4.18/css/AdminLTE.min.css";
const ioniconsLink = document.createElement("link");
ioniconsLink.rel = "stylesheet";
ioniconsLink.href = "https://code.ionicframework.com/ionicons/2.0.1/css/ionicons.min.css";
// Append the links to the head
document.head.appendChild(adminLteLink);
document.head.appendChild(ioniconsLink);



    let left = $(document).scrollLeft();
    let top = $(document).scrollTop();

    loadDashboardCardData(); 
    loadYearOptions();
    loadStoreOptions (); 
    loadSalesBenefitSummary(selectedYear.value,selectedStore.value );
    GetItemStock(selectedStore_stock.value); 
    GetCurrentOrder(0);  
    GetItemTransaction(3);  
    loadGetUnpaidPayroll();
    GetInvoiceTotalForCharts(); 

    $(document).scrollLeft(left);
    $(document).scrollTop(top);
  }, [page, confirmPage]);


  const { register, control } = useForm(
    {
      mode: "onTouched",
    }
  ); 
  const backendApiUrl = process.env.REACT_APP_BACKEND_API;


  const loadDashboardCardData = () => {
    instance.get( `common/GetDashboardCardData` )
      .then((res) => {
        //console.log('GetDashboardCardData',res.data.res);
        setStockBalance( JSON.parse(res.data.res.StockBalance)) ; 
        setMonthlySale( JSON.parse(res.data.res.MonthlySale)) ; 
        setPaidAmount( JSON.parse(res.data.res.PaidAmount)) ; 
        setInvoice ( JSON.parse(res.data.res.Invoice)) ; 
       console.log(stockBalance) ; 
       console.log(JSON.parse(res.data.res.MonthlySale)) ; 
       console.log(JSON.parse(res.data.res.PaidAmount)) ; 
       console.log(JSON.parse(res.data.res.Invoice)) ; 

      });
  };

  const loadYearOptions = () => {
    instance.get(`common/getfsmdropdownyear`).then((res) => {
      res.data.res.push({ value: 0, label: 'Select Year'});
        setYearData(res.data.res);});
}; 

const loadStoreOptions = () => {
   instance
    .post(`common/getdropdownpermitcalltype/fsm_permit_store/${globalValue.userid}/1`)
    .then((res) => {
      setStoreData(res.data.res);
      setStoreData_stock(res.data.res);
      setStoreData_currentOrder(res.data.res); 
      setStoreData_itemTransfer(res.data.res);  

    }); 
};

  const loadSalesBenefitSummary = (x,y) => {
    instance.get( `common/GetSalesBenefitSummary?Year=${x}&store=${y}` )
    .then((res) => {
      console.log('Benefit',res.data.res);
      setsalesBenefit(res.data.res); 

         const cleanedData = res.data.res.map(item => ({
        ...item,
        EmployeeBenefit: Number(item.EmployeeBenefit), // Convert to number
      }));
          debugger;
      console.log('Emp Chart Data:', cleanedData);
      setBenefitChartsData(cleanedData); 


    });
  };

  
  const handleTabClick = (e, tabId) => {
    e.preventDefault(); 
    setActiveTab(tabId);
  };

  const LoadBenefitData = (x, y) => {
      instance.get( `common/GetSalesBenefitSummary?Year=${x}&store=${y}` ) 
      .then((res) => {
        console.log('Benefit',res.data.res);
        setsalesBenefit(res.data.res); 
                const cleanedData = res.data.res.map(item => ({
        ...item,
        EmployeeBenefit: Number(item.EmployeeBenefit), // Convert to number
      }));
          debugger;
      console.log('Emp Chart Data:', cleanedData);
      setBenefitChartsData(cleanedData); 
      });
  };

  const GetItemStock = (x) => {
    instance.get( `common/GetItemStock?store=${x}` ) 
    .then((res) => {
      console.log('setInventoryStock',res.data.res);
      setInventoryStock(res.data.res); 
    });
  };

  const LoadItemStock= (x) => {
    GetItemStock(x); 
};

const  GetCurrentOrder = (x) => {
  instance.get( `common/GetCurrentOrder?store=${x}` ) 
  .then((res) => {
    console.log('setCurrentOrder',res.data.res);
    setCurrentOrder(res.data.res);  
  });
};

const LoadCurrentOrder= (x) => {
  GetCurrentOrder(x);  
};

  const LoadSalesBenefitSummaryExcel = () => {
        window.open(backendApiUrl +`common/GetSalesBenefitSummaryExcel?Year=${selectedYear.value}&store=${selectedStore.value}` );
  }; 

  const  GetItemTransaction = (x) => {
    const fromDate = document.getElementById("txtFromDate_4").value;
    const toDate = document.getElementById("txtToDate_4").value;
    debugger; 
    instance.get( `common/GetItemTransaction?store=${x}&fromDate=${fromDate}&toDate=${toDate}` ) 
    .then((res) => {
      console.log('setItemTransfer',res.data.res);
      setItemTransfer(res.data.res);  
    });
  };



  const LoadItemTransaction= (x) => {
    GetItemTransaction(x);  
  };

  const handleClose = () => {
    setShowModal(false);
  };
  
  const ViewTransactionDetails = (item) => {
    setShowModal(true);
    setItem(item);
    setItemTransferDetails([]); 
  };
  const handleCheckboxChange = (option) => {
    setSelectedOptions((prevSelected) =>
      prevSelected.some((item) => item.value === option.value)
        ? prevSelected.filter((item) => item.value !== option.value) // Uncheck
        : [...prevSelected, option] // Check
    );
  };

    const loadTransactionDetails = () => {
      const fromDate = document.getElementById("txtFromDate").value;
      const toDate = document.getElementById("txtToDate").value;
      const storeValue = document.getElementById("dlStore").value;
      const ids = selectedOptions.map(option => option.value).join(',');

      instance.get( `common/GetItemTransactionDetails?fromDate=${fromDate}&ToDate=${toDate}&StoreId=${storeValue}&ItemId=${item.ItemId}&TransactionTypeIds=${ids}` ) 
      .then((res) => {
        console.log('setItemTransferDetails',res.data.res);
        setItemTransferDetails(res.data.res);   
      });
  };

  const loadGetUnpaidPayroll = () => {
    instance.get( `common/GetUnpaidPayroll` ) 
    .then((res) => {
      console.log('Unpaid',res.data.res);
      setUnpaidPayroll(res.data.res);   
    });
};


const loadTop100Beneficiary = () => {
  const fromDate = document.getElementById("txtFromDate_1").value;
  const empCode = document.getElementById("txtEmpCode").value; 
  const toDate = document.getElementById("txtToDate_1").value;
  instance.get( `common/GetTop100Beneficiary?fromDate=${fromDate}&ToDate=${toDate}&empCode=${empCode}` )   
  .then((res) => {
    console.log('setItemTransferDetails',res.data.res);
    setTop100Beneficiary(res.data.res);    
  });
};


const handleTop100Close = () => {
  setShowTop100Modal(false);
};


const ViewBenefitDetails = (item) => { 
  setShowTop100Modal(true); 
// call api 
const fromDate = document.getElementById("txtFromDate_1").value;
const toDate = document.getElementById("txtToDate_1").value; 
setSelectedEmp({
  ...item,  
  fromDate: fromDate, 
  toDate: toDate  
});
instance.get( `common/GetBeneficiaryDetails?fromDate=${fromDate}&ToDate=${toDate}&EmpCode=${item.id}` )   
.then((res) => {
  console.log('setItemTransferDetails',res.data.res);
  setTop100BeneficiaryDetails(res.data.res);     
});

};

const loadOrderCollection = () => {
  const fromDate = document.getElementById("txtFromDate_2").value;
  const toDate = document.getElementById("txtToDate_2").value;
  instance.get( `common/GetOrdercollection?fromDate=${fromDate}&ToDate=${toDate}` )    
  .then((res) => {
    console.log('loadOrderCollection',res.data.res);  
    setorderCollection(res.data.res);      
  });
};




const GetInvoiceTotalForCharts = () => {
  const fromDate = document.getElementById("txtFromDate_3").value;
  const toDate = document.getElementById("txtToDate_3").value;

  instance
    .get(`common/GetInvoiceTotalForCharts?fromDate=${fromDate}&ToDate=${toDate}&storeId=${selectedStore_itemTransfer.value}`)
    .then((res) => {
      const cleanedData = res.data.res.map(item => ({
        ...item,
        totalInvoice: Number(item.totalInvoice), // Convert to number
      }));

      console.log('Cleaned Chart Data:', cleanedData);
      setChartsData(cleanedData);
    });
};

  return (
    <div>
      <ToastLoad />
      <div id="accordion">
        <div className="card-body">
          <div className="row">
          <div class="col-md-3 col-sm-6 col-xs-12">
            <div class="info-box">
            <span class="info-box-icon bg-red"><i class="fa fa-cubes"></i></span>
               <div class="info-box-content">
                <span class="info-box-text">Current Stock :
                  <span style={{fontWeight:"bold" , fontSize:"18px"}}>{stockBalance.CurrentStock}</span>
                  </span>
                  <span class="info-box-text">Waiting Items :
                  <span style={{fontWeight:"bold" , fontSize:"18px"}}>{stockBalance.WaitingForConfirmation}</span>
                  </span>
                  <span class="info-box-text">Actual Stock :
                  <span style={{fontWeight:"bold" , fontSize:"18px"}}>{stockBalance.ActualStock}</span>
                  </span>
              </div>
            </div>
          </div>
          <div class="col-md-3 col-sm-6 col-xs-12">
            <div class="info-box">
            <span class="info-box-icon bg-aqua">   <i className="fa fa-clipboard-list"></i></span>
               <div class="info-box-content">
               <span class="info-box-text">Today Sale : 
                  <span style={{fontWeight:"bold" , fontSize:"18px"}}>{monthlySale.TodaySale}</span>
               </span>
               <span class="info-box-text">Monthly Sale : 
                  <span style={{fontWeight:"bold" , fontSize:"18px"}}>{monthlySale.MonthlySale}</span>
               </span>
              </div>
            </div>
          </div>
          <div class="col-md-3 col-sm-6 col-xs-12">
            <div class="info-box">
            <span class="info-box-icon bg-yellow"> <i className="fa">&#x09F3;</i></span>
               <div class="info-box-content">
               <span class="info-box-text">Paid Amount :  
                  <span style={{fontWeight:"bold" , fontSize:"18px"}}>{paidAmount.PaidAmount}</span>
               </span>
               <span class="info-box-text">UnPaid Amount : 
                  <span style={{fontWeight:"bold" , fontSize:"18px"}}> {paidAmount.UnPaidAmount}</span>
               </span>
              </div>
            </div>
          </div>
          <div class="col-md-3 col-sm-6 col-xs-12">
            <div class="info-box">
            <span class="info-box-icon bg-green"><i className="fa fa-shopping-cart"></i></span>
               <div class="info-box-content">
               <span class="info-box-text">Today Invoice :  
                  <span style={{fontWeight:"bold" , fontSize:"18px"}}> {invoice.TodayInvoice} ({invoice.TodayEmp}) </span>
               </span>
               <span class="info-box-text">Monthly Invoice :  
                  <span style={{fontWeight:"bold" , fontSize:"18px"}}> {invoice.MonthlyInvoice} ({invoice.MonthlyEmp}) </span>
               </span>
              </div>
            </div>
          </div>
          </div>
          <div className="row">
          <div className="col-md-12" >
          <div className="mt-5" style={{background:"white", padding:"20px 20px"}}>
              {/* Tab Navigation */}
              <ul className="nav nav-tabs" id="myTab" role="tablist">
                <li className="nav-item" role="presentation">
                  <a
                    className={`nav-link ${activeTab === "home" ? "active" : ""}`}
                    id="home-tab"
                    href="#home"
                    role="tab"
                    aria-controls="home"
                    aria-selected={activeTab === "home" ? "true" : "false"}
                    onClick={(e) => handleTabClick(e, "home")}
                  >
                  Inventory Stock
                  </a>
                </li>
                <li className="nav-item" role="presentation">
                  <a
                    className={`nav-link ${activeTab === "profile" ? "active" : ""}`}
                    id="profile-tab"
                    href="#profile"
                    role="tab"
                    aria-controls="profile"
                    aria-selected={activeTab === "profile" ? "true" : "false"}
                    onClick={(e) => handleTabClick(e, "profile")}
                  >
                   Sales & Benefit  
                  </a>
                </li>
                <li className="nav-item" role="presentation">
                  <a
                    className={`nav-link ${activeTab === "contact" ? "active" : ""}`}
                    id="contact-tab"
                    href="#contact"
                    role="tab"
                    aria-controls="contact"
                    aria-selected={activeTab === "contact" ? "true" : "false"}
                    onClick={(e) => handleTabClick(e, "contact")}
                  >
                   Current Order 
                  </a>
                </li>
                <li className="nav-item" role="presentation">
                  <a
                    className={`nav-link ${activeTab === "settings" ? "active" : ""}`}
                    id="settings-tab"
                    href="#settings"
                    role="tab"
                    aria-controls="settings"
                    aria-selected={activeTab === "settings" ? "true" : "false"}
                    onClick={(e) => handleTabClick(e, "settings")}
                  >
                   Item Transaction & Current Stock 
                  </a>
                </li>
                <li className="nav-item" role="presentation">
                  <a
                    className={`nav-link ${activeTab === "unpaidPayroll" ? "active" : ""}`}
                    id="settings-tab"
                    href="#unpaidPayroll"
                    role="tab"
                    aria-controls="settings"
                    aria-selected={activeTab === "unpaidPayroll" ? "true" : "false"}
                    onClick={(e) => handleTabClick(e, "unpaidPayroll")}
                  >
                  Unpaid Payroll
                  </a>
                </li>
                <li className="nav-item" role="presentation">
                  <a
                    className={`nav-link ${activeTab === "Top100Beneficiary" ? "active" : ""}`} 
                    id="settings-tab"
                    href="#Top100Beneficiary"
                    role="tab"
                    aria-controls="settings"
                    aria-selected={activeTab === "Top100Beneficiary" ? "true" : "false"}
                    onClick={(e) => handleTabClick(e, "Top100Beneficiary")}
                  >
                     Top 100 Beneficiary
                  </a>
                </li>
                     <li className="nav-item" role="presentation">
                  <a
                    className={`nav-link ${activeTab === "OrderCollection" ? "active" : ""}`} 
                    id="settings-tab"
                    href="#OrderCollection"
                    role="tab"
                    aria-controls="settings"
                    aria-selected={activeTab === "OrderCollection" ? "true" : "false"}
                    onClick={(e) => handleTabClick(e, "OrderCollection")}
                  >
                     Order Collection
                  </a>
                </li>
                <li className="nav-item" role="presentation">
                  <a
                    className={`nav-link ${activeTab === "DisplayCharts" ? "active" : ""}`} 
                    id="settings-tab"
                    href="#DisplayCharts"
                    role="tab"
                    aria-controls="settings"
                    aria-selected={activeTab === "DisplayCharts" ? "true" : "false"}
                    onClick={(e) => handleTabClick(e, "DisplayCharts")}
                  > 
                     Display Charts
                  </a>
                </li>
              </ul>

              {/* Tab Content */}
              <div className="tab-content" id="myTabContent">
                 {/* Tab- 1 */}
                <div
                  className={`tab-pane fade ${activeTab === "home" ? "show active" : ""}`}
                  id="home"
                  role="tabpanel"
                  aria-labelledby="home-tab"
                >
                  <div  style={{ margin:"auto", minHeight:"50px", padding:"5px"}}>
                  <div className="row">
                      <div className="col-lg-9 text-right">
                          <label className="control-label" style={labelStyle}>Store:</label>
                      </div>
                      <div className="col-lg-3">
                          <Controller
                          control={control}
                          name="storeid"
                          render={({ onChange }) => (
                          <Select
                          styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                          options={storeData_stock}
                          onChange={(e) => { onChange((e.value, e.label),
                          setSelectedStore_stock({ label: e.label, value: e.value}),
                            LoadItemStock(e.value ) 
                          ); }}
                          value={{ label: selectedStore_stock.label ? selectedStore_stock.label : "", value: selectedStore_stock.value ? selectedStore_stock.value : 0}}                      
                          />
                          )}
                          />
                      </div>
                  </div>
                  </div>
           
                <div style={{maxHeight:"calc(100vh - 410px)", overflow:"auto" }}>
                <table className="table table-hover" style={{ margin: "auto"  , background:"white", borderCollapse:"collapse"} }>
                  <thead style={{position:"sticky", top:"-0.5px"}}>
                    <tr style={{ fontSize: "14px", background: "rgb(60, 141, 188)", color:"white", fontWeight: "bold" }}>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>#</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Item Name</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Item Code</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Total Stock</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Waiting Confirmation</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Waiting Delivery</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Available Stock</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Weight</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Unit</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Rate</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Local Rate</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Total Value</th>
                    </tr>
                  </thead>
                  <tbody style={{marginTop:"4px"}}>
                    {inventoryStock.map((item, index) => (
                    <tr key={index} style={{cursor:"pointer"}}>
                    <td  style={{fontSize:"12px"}}>{index + 1}</td>
                    <td  style={{fontSize:"12px", textAlign:"left", fontWeight:"bold"}}>{item.ItemName}</td>
                    <td  style={{fontSize:"12px"}}>{item.ItemCode}</td>
                    <td  style={{fontSize:"12px"  ,background:"yellow" , color:"black", textAlign:"center", fontWeight:"bold"}}>{item.ActualStock}</td>
                    <td  style={{fontSize:"12px", background:"rgb(245 175 175)" , color:"black", textAlign:"center", fontWeight:"bold"}}>{item.WaitingForConfirmation}</td>
                    <td  style={{fontSize:"12px", background:"#c6e1c6"  , fontWeight:"bold",  textAlign:"center"}}>{item.WaitingForDelivery}</td>
                    <td  style={{fontSize:"12px" ,  background:"#ccc" , textAlign:"center" , fontWeight:"bold"}}>{item.CurrentStock}</td>
                    <td  style={{fontSize:"12px"}}>{item.Weight}</td>
                    <td  style={{fontSize:"12px"}}>{item.MesurementUnitName}</td>
                    <td  style={{fontSize:"12px"}}>{item.Rate}</td>
                    <td  style={{fontSize:"12px"}}>{item.LocalRate}</td>
                    <td  style={{fontSize:"12px",  background:"#d9fde1" , fontWeight:"bold" }}>{parseFloat(item.TotalValue).toFixed(2)}</td>
                    </tr>
                    ))}
                  </tbody>
                  </table>
                </div>
                </div>
                {/* Tab- 2 */}
                <div
                  className={`tab-pane fade ${activeTab === "profile" ? "show active" : ""}`}
                  id="profile"
                  role="tabpanel"
                  aria-labelledby="profile-tab"
                >
              <div id="searchBar"  style={{ margin:"auto", minHeight:"50px", padding:"5px"}}>
              <div className="row">
                  <div className="col-lg-3 text-right">
                    <label className="control-label" style={labelStyle}>Store:</label>
                  </div>
                  <div className="col-lg-3">
                    <Controller
                      control={control}
                      name="storeid"
                      render={({ onChange }) => (
                        <Select
                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                        options={storeData}
                        onChange={(e) => { onChange((e.value, e.label),
                           setSelectedStore({ label: e.label, value: e.value}),
                           LoadBenefitData(selectedYear.value,e.value ) 
                          ); }}
                        value={{ label: selectedStore.label ? selectedStore.label : "", value: selectedStore.value ? selectedStore.value : 0}}                      
                        />
                      )}
                    />
                  </div>
                        <div className="col-lg-1 text-right">
                            <label className="control-label"  style={labelStyle}>Select Year : </label>
                        </div>
                        <div className="col-lg-3">
                        <Controller
                            control={control}
                            name="yearid"
                            render={({ onChange }) => (
                                <Select
                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                    options={yearData ? yearData : []}
                                    onChange={(val) => { onChange((val.label,val.value), 
                                        setSelectedYear({value:val.value,label:val.label}),
                                        LoadBenefitData(val.value,selectedStore.value ) 
                                      );
                                    }}
                                    value={{ label:selectedYear.label, value: selectedYear.value}}
                                    />
                            )}
                        />
                        </div>
                        <div className="col-lg-2 text-right">
                        <button
                        type="submit"
                        onClick={LoadSalesBenefitSummaryExcel}
                        class="btn btn-primary"
                        data-placement="top"
                        title="View"
                        data-toggle="collapse"
                        data-target="#collapseOne"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <i class="fa fa-fw fa-download"></i>Export To Excel
                      </button>
                        </div>
             </div>

                

              </div>
              <table className="table table-hover" style={{ margin:"auto"}}>
              <thead style={{position:"sticky", top:"-0.5px"}}>
                <tr style={{fontSize:"14px", background:"rgb(60, 141, 188)", color:"white", fontWeight:"bold"}}>
                  <th style={{fontSize:"14px",  fontWeight:"bold"}}>#</th>
                  <th style={{fontSize:"14px",  fontWeight:"bold"}}>Month</th>
                  <th style={{fontSize:"14px",  fontWeight:"bold"}}>FPC Sales Value</th>
                  <th style={{fontSize:"14px",  fontWeight:"bold"}}>Local Market Value</th>
                  <th style={{fontSize:"14px",  fontWeight:"bold"}}>Employee Benefit</th>
                  <th style={{fontSize:"14px",  fontWeight:"bold"}}>Benefit %</th>
                </tr>
              </thead>
              <tbody style={{marginTop:"35px"}}>
                {salesBenefit.map((item, index) => (
                  <tr key={index} style={{cursor:"pointer"}}>
                    <td style={{fontSize:"12px"}}>{index + 1}</td>
                    <td style={{fontSize:"12px", textAlign:"left", fontWeight:"bold"}}>{item.Month}</td>
                    <td style={{fontSize:"12px"}}>{ parseFloat(item.SalesValue).toFixed(2) }</td>
                    <td style={{fontSize:"12px"}}>{  parseFloat(item.LocalValue).toFixed(2)  }</td>
                    <td style={{fontSize:"12px", textAlign:"left"}}>{   parseFloat(item.EmployeeBenefit).toFixed(2)  }</td>
                    <td style={{fontSize:"12px"}}>{parseFloat(item.BenefitPercentage).toFixed(2)} %</td>
                  </tr>
                ))}
                  <tr  style={{fontSize:"14px", background:"rgb(239 245 207)", fontWeight:"bold"}}>
                  <td colSpan="2" style={{fontSize:"14px", fontWeight: "bold"}}>Total</td>
                  <td style={{fontSize:"14px", fontWeight: "bold"}}>
                    {salesBenefit.reduce((acc, item) => acc + parseFloat(item.SalesValue), 0).toFixed(2)}
                  </td>
                  <td style={{fontSize:"14px", fontWeight: "bold"}}>
                    {salesBenefit.reduce((acc, item) => acc + parseFloat(item.LocalValue), 0).toFixed(2)}
                  </td>
                  <td style={{fontSize:"14px", fontWeight: "bold"}}>
                    {salesBenefit.reduce((acc, item) => acc + parseFloat(item.EmployeeBenefit), 0).toFixed(2)}
                  </td>
                      <td style={{fontSize:"14px", fontWeight: "bold"}}>
                      {
                      (
                      (salesBenefit.reduce((acc, item) => acc + parseFloat(item.LocalValue), 0) - 
                      salesBenefit.reduce((acc, item) => acc + parseFloat(item.SalesValue), 0)) * 100 / 
                      salesBenefit.reduce((acc, item) => acc + parseFloat(item.LocalValue), 0)
                      ).toFixed(2)
                      } %
                      </td>
                </tr>
              </tbody>
            </table>

                 <div>
                    <div className="row" style={{paddingTop:"20px"}}>
                      {benefitchartsData.length>0 &&(
                        <>       
                           <div className="col-md-12">
                    <SalesAndBenefitChart data={benefitchartsData} />  
                    </div>
                    {/* <div className="col-md-6">
                    <InvoiceBarChart data={chartsData} /> 
                    </div> */}
                        </>
                  
                      )}
                
                    </div>
                </div>
                </div>
   {/* Tab- 3 */}
                <div
                  className={`tab-pane fade ${activeTab === "contact" ? "show active" : ""}`}
                  id="contact"
                  role="tabpanel"
                  aria-labelledby="contact-tab"
                >
                <div  style={{ margin:"auto", minHeight:"50px", padding:"5px"}}>
                  <div className="row">
                      <div className="col-lg-9 text-right">
                          <label className="control-label" style={labelStyle}>Store:</label>
                      </div>
                      <div className="col-lg-3">
                          <Controller
                          control={control}
                          name="storeid"
                          render={({ onChange }) => (
                          <Select
                          styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                          options={storeData_currentOrder}
                          onChange={(e) => { onChange((e.value, e.label),
                          setSelectedStore_currentOrder({ label: e.label, value: e.value}),
                          LoadCurrentOrder(e.value ) 
                          ); }}
                          value={{ label: selectedStore_currentOrder.label ? selectedStore_currentOrder.label : "", value: selectedStore_currentOrder.value ? selectedStore_currentOrder.value : 0}}                      
                          />
                          )}
                          />
                      </div>
                  </div>
                  </div>

                  <div style={{maxHeight:"calc(100vh - 410px)", overflow:"auto" }}>
                <table className="table table-hover" style={{ margin: "auto"  , background:"white", borderCollapse:"collapse"} }>
                  <thead style={{position:"sticky", top:"-0.5px"}}>
                    <tr style={{ fontSize: "14px", background: "rgb(60, 141, 188)", color:"white", fontWeight: "bold" }}>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>#</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Item Name</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Item Code</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Waiting Confirmation</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Waiting Delivery</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Deliverd</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Total Order</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Unit</th>
                    <th style={{fontSize:"14px",  fontWeight:"bold"}}>Rate</th>
                    </tr>
                  </thead>
          
                  <tbody style={{marginTop:"4px"}}>
                    {currentOrder.map((item, index) => (
                    <tr key={index} style={{cursor:"pointer"}}>
                    <td  style={{fontSize:"12px"}}>{index + 1}</td>
                    <td  style={{fontSize:"12px", textAlign:"left", fontWeight:"bold"}}>{item.ItemName}</td>
                    <td  style={{fontSize:"12px"}}>{item.ItemCode}</td>
                    <td  style={{fontSize:"12px",  textAlign:"center", fontWeight:"bold"}}>{item.WaitingForConfirmation}</td>
                    <td  style={{fontSize:"12px" , fontWeight:"bold"}}>{item.WaitingForDelivery}</td>
                    <td  style={{fontSize:"12px",  fontWeight:"bold"}}>{item.DeliveredQty  }</td>
                    <td  style={{fontSize:"12px" , background:"#ccc", fontWeight:"bold"}}>{item.TotalOrderQty}</td>
                    <td  style={{fontSize:"12px"}}>{item.MesurementUnitName}</td>
                    <td  style={{fontSize:"12px"}}>{item.Rate}</td>
                    </tr>
                    ))}
                  </tbody>
                  </table>
                </div>
                </div>
   {/* Tab- 4 */}
                <div
                  className={`tab-pane fade ${activeTab === "settings" ? "show active" : ""}`}
                  id="settings"
                  role="tabpanel"
                  aria-labelledby="settings-tab"
                >
                   <div  style={{ margin:"auto", minHeight:"50px", padding:"5px"}}>
                  <div className="row">
                      <div className="col-lg-9 text-right">
                        <div className="d-flex justify-content-end align-items-center" style={{ paddingLeft: "10px" }}>
                             <div className="d-flex align-items-center">
                                <label className="mr-1 font-weight-bold" style={{minWidth:"50px"}}>From: </label>
                                <input type="date" id="txtFromDate_4" className="form-control" style={{ fontSize: "12px", height: "35px", minWidth: "220px" }} />
                              </div>
                              <div className="d-flex align-items-center">
                                <label className="mr-1 font-weight-bold" style={{minWidth:"50px"}}>To: </label>
                                <input type="date" id="txtToDate_4" className="form-control" style={{ fontSize: "12px", height: "35px", minWidth: "220px" }} />
                              </div>
                        </div>
                             
                      </div>
                      <div className="col-lg-3">         
                             {/* <label className="control-label" style={labelStyle}>Store:</label> */}
                          <Controller
                          control={control}
                          name="storeid"
                          render={({ onChange }) => (
                          <Select
                          styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                          options={storeData_itemTransfer}
                          onChange={(e) => { onChange((e.value, e.label),
                          setSelectedStore_itemTransfer({ label: e.label, value: e.value}),
                          LoadItemTransaction(e.value ) 
                          ); }}
                          value={{ label: selectedStore_itemTransfer.label ? selectedStore_itemTransfer.label : "", value: selectedStore_itemTransfer.value ? selectedStore_itemTransfer.value : 0}}                      
                          />
                          )}
                          />
                      </div>
                  </div>
                  </div>

                  <div style={{maxHeight:"calc(100vh - 410px)", overflow:"auto" }}>
                <table className="table  table-hover" border={1} style={{ margin: "auto"  , background:"white", borderCollapse:"collapse"} }>
                  <thead style={{position:"sticky", top:"0px",  background: "rgb(60, 141, 188)"}}>
                    <tr   style={{ fontSize: "14px", background: "rgb(60, 141, 188)", color:"white", fontWeight: "bold" }}>
                    <th rowSpan={3}  style={{fontSize:"14px",  fontWeight:"bold"}}>#</th>
                    <th rowSpan={3}  style={{fontSize:"14px",  fontWeight:"bold"}}>Item Code</th>
                    <th rowSpan={3}  style={{fontSize:"14px",  fontWeight:"bold"}}>Item Name</th>
                    <th rowSpan={3} style={{fontSize:"14px",  fontWeight:"bold"}}>Unit</th> 
                    <th colSpan={6} style={{fontSize:"14px",  fontWeight:"bold", textAlign:"center"}}>Opening Transaction</th>
                    <th colSpan={15} style={{fontSize:"14px",  fontWeight:"bold" , textAlign:"center"}}>Current Transaction</th>
                    </tr>

                    <tr style={{ fontSize: "14px", background: "rgb(60, 141, 188)", color:"white", fontWeight: "bold"}}>
                        <th rowSpan={2} style={{fontSize:"14px",  fontWeight:"bold"}}>Purchase</th>
                        <th rowSpan={2} style={{fontSize:"14px",  fontWeight:"bold"}}>Sales</th>
                        <th rowSpan={2} style={{fontSize:"14px",  fontWeight:"bold"}}>Sales Return</th>
                        <th rowSpan={2} style={{fontSize:"14px",  fontWeight:"bold"}}>Damage</th>
                        <th rowSpan={2} style={{fontSize:"14px",  fontWeight:"bold"}}>Rate</th>
                        <th rowSpan={2} style={{fontSize:"14px",  fontWeight:"bold"}}>Opening Stock</th> 

                        <th colSpan={3} style={{fontSize:"14px",  fontWeight:"bold" , textAlign:"center"}}>Purchase</th>
                        <th colSpan={3}  style={{fontSize:"14px",  fontWeight:"bold" , textAlign:"center"}}>Sales</th>
                        <th colSpan={3}  style={{fontSize:"14px",  fontWeight:"bold" , textAlign:"center"}}>Sales Return</th>
                        <th colSpan={3}  style={{fontSize:"14px",  fontWeight:"bold" , textAlign:"center"}}>Damage</th>
                        <th colSpan={3} style={{fontSize:"14px",  fontWeight:"bold" , textAlign:"center"}}>Closing Stock</th> 
                    </tr>
                    <tr style={{ fontSize: "14px", background: "rgb(60, 141, 188)", color:"white", fontWeight: "bold"}}>
                        <th style={{fontSize:"14px",  fontWeight:"bold"}}>Qty</th>
                        <th style={{fontSize:"14px",  fontWeight:"bold"}}>Rate</th>
                        <th style={{fontSize:"14px",  fontWeight:"bold"}}>Amount</th>
                        <th style={{fontSize:"14px",  fontWeight:"bold"}}>Qty</th>
                        <th style={{fontSize:"14px",  fontWeight:"bold"}}>Rate</th>
                        <th style={{fontSize:"14px",  fontWeight:"bold"}}>Amount</th>
                        <th style={{fontSize:"14px",  fontWeight:"bold"}}>Qty</th>
                        <th style={{fontSize:"14px",  fontWeight:"bold"}}>Rate</th>
                        <th style={{fontSize:"14px",  fontWeight:"bold"}}>Amount</th>
                        <th style={{fontSize:"14px",  fontWeight:"bold"}}>Qty</th>
                        <th style={{fontSize:"14px",  fontWeight:"bold"}}>Rate</th>
                        <th style={{fontSize:"14px",  fontWeight:"bold"}}>Amount</th>
                        <th style={{fontSize:"14px",  fontWeight:"bold"}}>Qty</th>
                        <th style={{fontSize:"14px",  fontWeight:"bold"}}>Rate</th>
                        <th style={{fontSize:"14px",  fontWeight:"bold"}}>Amount</th>
                    </tr>


                  </thead>
          
                  <tbody style={{marginTop:"4px"}}>
                    {itemTransfer.map((item, index) => (
                    <tr  onClick={() => ViewTransactionDetails(item)} key={index} style={{cursor:"pointer"}} title="Click To view Details"  >
                    <td  style={{fontSize:"12px"}}>{index + 1}</td>
                          <td  style={{fontSize:"12px", textAlign:"left"}}> {item.ItemCode}</td>
                    <td  style={{fontSize:"12px", textAlign:"left"}}>{item.ItemName} </td>
              
                    <td  style={{fontSize:"12px"}}>{item.Unit}</td>

                    <td  style={{fontSize:"12px", textAlign:"left"}}>{item.OpeningPurchase}</td> 
                    <td  style={{fontSize:"12px", textAlign:"left"}}>{item.OpeningSales}</td> 
                    <td  style={{fontSize:"12px", textAlign:"left"}}>{item.OpeningSalesReturn}</td> 
                    <td  style={{fontSize:"12px", textAlign:"left"}}>{item.OpeningDamage}</td>  
                    <td  style={{fontSize:"12px", textAlign:"left"}}>{parseFloat(item.OpeningRate).toFixed(2)}</td> 
                    <td  style={{fontSize:"12px", textAlign:"left", background:"#fdd2d0", fontWeight:"bold"}}>{item.OpeningStock}</td> 

                    <td  style={{fontSize:"12px",  textAlign:"center", fontWeight:"bold", background:"#ccc"}}>{item.Purchase}</td>
                    <td  style={{fontSize:"12px",  textAlign:"center" , background:"#ccc"}}>{parseFloat(item.PurChaseRate).toFixed(2)}</td>
                    <td  style={{fontSize:"12px",  textAlign:"center" , background:"#ccc"}}>{parseFloat(item.PurchaseAmount).toFixed(2)}</td>


                    <td  style={{fontSize:"12px" , fontWeight:"bold" , background:"rgb(245 244 211)"}}>{item.Sales}</td>
                    <td  style={{fontSize:"12px",  textAlign:"center", background:"rgb(245 244 211)"}}>{parseFloat(item.SalesRate).toFixed(2)}</td>
                    <td  style={{fontSize:"12px",  textAlign:"center" , background:"rgb(245 244 211)"}}>{parseFloat(item.SalesAmount).toFixed(2)}</td>


                    <td  style={{fontSize:"12px",  fontWeight:"bold" , background:"#ccc"}}>{item.SalesReturn }</td>
                    <td  style={{fontSize:"12px",  textAlign:"center" , background:"#ccc"}}>{parseFloat(item.SalesReturnRate).toFixed(2)}</td>
                    <td  style={{fontSize:"12px",  textAlign:"center" , background:"#ccc"}}>{parseFloat(item.SalesReturnAmount).toFixed(2)}</td>

                    <td  style={{fontSize:"12px"  , fontWeight:"bold", background:"rgb(245 244 211)" }}>{item.Damage}</td>
                    <td  style={{fontSize:"12px",  textAlign:"center" , background:"rgb(245 244 211)"}}>{parseFloat(item.DamageRate).toFixed(2)}</td>
                    <td  style={{fontSize:"12px",  textAlign:"center" , background:"rgb(245 244 211)"}}>{parseFloat(item.DamageAmount).toFixed(2)}</td> 

                    <td style={{
                          fontSize: "12px",
                          fontWeight:"bold" ,
                          background: 
                          
                          item.Stock > 0 && item.Stock <= 25 ? "rgb(251 251 103)" : 
                          item.Stock > 25? "rgb(209 241 209)" : 
                          "#f5c1c1",
                          color: "black"
                          }}> {item.Stock}


                    </td>
                    <td  style={{fontSize:"12px",  textAlign:"center" , background:"#ccc"}}>{parseFloat(item.ClosingRate).toFixed(2)}</td>
                    <td  style={{fontSize:"12px",  textAlign:"center" , background:"#ccc"}}>{parseFloat(item.ClosingAmount).toFixed(2)}</td> 
                   
                    </tr>
                    ))}
                  </tbody>
                  </table>
                </div>
           
                </div>
                  {/* Tab- 5 */}
                   <div
                  className={`tab-pane fade ${activeTab === "unpaidPayroll" ? "show active" : ""}`}
                  id="unpaidPayroll"
                  role="tabpanel"
                  aria-labelledby="settings-tab"
                >
               <br></br>

                  <div style={{maxHeight:"calc(100vh - 410px)", overflow:"auto" }}>
               <table
                  className="table table-hover"
                  style={{ margin: "auto", background: "white", borderCollapse: "collapse" }}
                >
                  <thead style={{ position: "sticky", top: "-0.5px" }}>
                    <tr
                      style={{
                        fontSize: "14px",
                        background: "rgb(60, 141, 188)",
                        color: "white",
                        fontWeight: "bold",
                      }} 
                    >
                      <th style={{ fontSize: "14px", fontWeight: "bold" }}>#</th>
                      <th style={{ fontSize: "14px", fontWeight: "bold" }}>Transaction Date</th>
                      <th style={{ fontSize: "14px", fontWeight: "bold" }}>Delivery Slip No</th>
                      <th style={{ fontSize: "14px", fontWeight: "bold" }}>Employee Name</th>
                      <th style={{ fontSize: "14px", fontWeight: "bold" }}>Employee ID</th>
                      <th style={{ fontSize: "14px", fontWeight: "bold" }}>Mobile No</th>
                      <th style={{ fontSize: "14px", fontWeight: "bold" }}>Total Amount</th>
                    </tr>
                  </thead>
                  <tbody style={{ marginTop: "4px" }}>
                    {unpaidPayroll.map((group, groupIndex) => (
                      <React.Fragment key={group.companyId}>
                        {/* Group Header */}
                        <tr>
                          <td 
                            colSpan="7"
                            style={{
                              fontWeight: "bold",
                              backgroundColor: "rgb(235 237 241)",
                              textAlign: "left",
                               fontSize: "20px"
                            }}
                          >
                             {group.companyName} 
                          </td>
                        </tr>
                        {/* Group Details */}
                        {group.payrollDetails.map((detail, detailIndex) => (
                          <tr key={detailIndex}>
                            <td style={{ fontSize: "12px" }}>{detailIndex + 1}</td>
                            <td style={{ fontSize: "12px", textAlign: "left" }}>{detail.transactionDate}</td>
                            <td style={{ fontSize: "12px", textAlign: "center" }}>{detail.deliverySlipNo}</td>
                            <td style={{ fontSize: "12px", textAlign: "center" }}>{detail.employeeName}</td>
                            <td style={{ fontSize: "12px", textAlign: "center" }}>{detail.employeeID}</td>
                            <td style={{ fontSize: "12px", textAlign: "left" }}>{detail.mobileNo}</td>
                            <td style={{ fontSize: "12px", textAlign: "center" }}>{detail.totalAmount}</td>
                          </tr>
                        ))}
                        {/* Group Total */}
                        <tr style={{backgroundColor: "rgb(253 241 241)"}}>
                          <td colSpan="6" style={{ fontWeight: "bold", textAlign: "right" , fontSize:"13px" }}>
                            Total for {group.companyName}:
                          </td>
                          <td
                            style={{
                              fontWeight: "bold",
                              textAlign: "center",
                                fontSize:"13px"
                              
                            }}
                          >
                            {group.payrollDetails
                              .reduce((sum, detail) => sum + parseFloat(detail.totalAmount), 0)
                              .toFixed(2)}
                          </td>
                        </tr>
                           <td colSpan="7" style={{height:"35px"}}></td>
                        <tr>

                        </tr>
                        
                      </React.Fragment>
                    ))}
                {/* Grand Total */}
                  </tbody>
                  <tfoot  style={{ position: "sticky", bottom: "-0.5px" }}>
                  <tr style={{ backgroundColor: "rgb(239, 245, 207)" }}>
                      <td colSpan="6" style={{ fontWeight: "bold", textAlign: "right", fontSize: "14px" }}>
                        Grand Total:
                      </td>
                      <td
                        style={{
                          fontWeight: "bold",
                          textAlign: "center",
                          fontSize: "14px",
                        }}
                      >
                        {unpaidPayroll
                          .reduce(
                            (grandTotal, group) =>
                              grandTotal +
                              group.payrollDetails.reduce((sum, detail) => sum + parseFloat(detail.totalAmount), 0),
                            0
                          )
                          .toFixed(2)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
                </div>
           
                </div>

                 {/* Tab- 6 top 100 beneficiary */}
                 <div
                  className={`tab-pane fade ${activeTab === "Top100Beneficiary" ? "show active" : ""}`}
                  id="Top100Beneficiary"
                  role="tabpanel"
                  aria-labelledby="settings-tab"
                >
               <div  style={{ margin:"auto", minHeight:"50px",padding:"5px"}}>
                     <div className="row">
                            <div className="col-lg-12 text-right">
                            <div className="d-flex justify-content-end align-items-center" style={{ paddingLeft: "10px" }}>
                            <div className="d-flex align-items-center">
                                <label className="mr-1 font-weight-bold" style={{minWidth:"70px"}}>Emp Code: </label> 
                                <input type="text" id="txtEmpCode" className="form-control" style={{ fontSize: "12px", height: "35px", minWidth: "220px" }} />
                              </div>
                              <div className="d-flex align-items-center">
                                <label className="mr-1 font-weight-bold" style={{minWidth:"50px"}}>From: </label>
                                <input type="date" id="txtFromDate_1" className="form-control" style={{ fontSize: "12px", height: "35px", minWidth: "220px" }} />
                              </div>
                              <div className="d-flex align-items-center">
                                <label className="mr-1 font-weight-bold" style={{minWidth:"50px"}}>To: </label>
                                <input type="date" id="txtToDate_1" className="form-control" style={{ fontSize: "12px", height: "35px", minWidth: "220px" }} />
                              </div>
                              <button type="button"  onClick={loadTop100Beneficiary}  className="btn btn-primary">
                                <i className="fa fa-search"></i> Search 
                              </button>
                            </div>
                          </div>
                     </div>
                  </div>
                  <div style={{maxHeight:"calc(100vh - 410px)", overflow:"auto" }}>
                <table className="table  table-hover" style={{ margin: "auto"  , background:"white", borderCollapse:"collapse"} }>
                  <thead style={{position:"sticky", top:"-0.5px"}}>
                      <tr style={{ fontSize: "14px", background: "rgb(60, 141, 188)", color:"white", fontWeight: "bold" }}>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>#</th>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Employee</th>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Emp Code</th>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Designation</th>  
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Mobile No</th>  
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Unit</th> 
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Total Amount</th>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Local Amount</th>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Benefit</th>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Benefit (%)</th> 
                      </tr>
                  </thead>
                  <tbody style={{marginTop:"4px"}}>
                      {top100Beneficiary.map((item, index) => (
                        <tr    onClick={() =>ViewBenefitDetails(item)}   key={index} style={{cursor:"pointer"}} title="Click To view Details"  >
                        <td  style={{fontSize:"12px"}}>{index + 1}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.MemberName}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.EmpCode}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.DesignationName}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.MobileNumber}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.UnitName}</td>
                        <td  style={{fontSize:"12px", textAlign:"center", fontWeight:"bold"}}>{parseFloat(item.TotalAmount).toFixed(2)}</td>
                        <td  style={{fontSize:"12px", fontWeight:"bold"}}>{parseFloat(item.LocalAmount).toFixed(2)}</td>
                        <td  style={{fontSize:"12px", fontWeight:"bold"}}>{parseFloat(item.Benefit ).toFixed(2)}</td>
                        <td  style={{fontSize:"12px", fontWeight:"bold" }}>{parseFloat(item.benefitPercentages).toFixed(2)} % </td>
                        </tr>
                      ))}
                  </tbody>
                  </table>
                </div>
                </div>

            {/* Tab- 7 Order Collection  */}
                 <div
                  className={`tab-pane fade ${activeTab === "OrderCollection" ? "show active" : ""}`}
                  id="OrderCollection" 
                  role="tabpanel"
                  aria-labelledby="settings-tab"
                >
               <div  style={{ margin:"auto", minHeight:"50px",padding:"5px"}}>
                     <div className="row">
                            <div className="col-lg-9 text-right">
                            <div className="d-flex justify-content-end align-items-center" style={{ paddingLeft: "10px" }}>
                     
                              <div className="d-flex align-items-center">
                                <label className="mr-1 font-weight-bold" style={{minWidth:"50px"}}>From: </label>
                                <input type="date" id="txtFromDate_2" className="form-control" style={{ fontSize: "12px", height: "35px", minWidth: "220px" }} />
                              </div>
                              <div className="d-flex align-items-center">
                                <label className="mr-1 font-weight-bold" style={{minWidth:"50px"}}>To: </label>
                                <input type="date" id="txtToDate_2" className="form-control" style={{ fontSize: "12px", height: "35px", minWidth: "220px" }} />
                              </div>
                              <button type="button"  onClick={loadOrderCollection}  className="btn btn-primary">
                                <i className="fa fa-search"></i> Search 
                              </button>
                            </div>
                          </div>
                          
                     </div>
                  </div>
                  <div style={{maxHeight:"calc(100vh - 410px)", overflow:"auto" }}>
                <table className="table  table-hover" style={{ margin: "auto"  , background:"white", borderCollapse:"collapse"} }>
                  <thead style={{position:"sticky", top:"-0.5px"}}>
                      <tr style={{ fontSize: "14px", background: "rgb(60, 141, 188)", color:"white", fontWeight: "bold" }}>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>#</th>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Employee</th>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Emp Code</th>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Designation</th>  
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Mobile No</th>  
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Address</th> 
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Total Order</th>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Total Item</th>
                      <th style={{fontSize:"14px",  fontWeight:"bold"}}>Order Amount</th>
                      </tr>
                  </thead>
                  <tbody style={{marginTop:"4px"}}>
                      {orderCollection.map((item, index) => (
                        <tr   key={index} style={{cursor:"pointer"}} title="Click To view Details"  >
                        <td  style={{fontSize:"12px"}}>{index + 1}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.MemberName}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.EmpCode}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.DesignationName}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.MobileNumber}</td>
                        <td  style={{fontSize:"12px", textAlign:"left"}}>{item.Address}</td>
                        <td  style={{fontSize:"12px", textAlign:"center", fontWeight:"bold"}}>{(item.TotalOrder)}</td>
                        <td  style={{fontSize:"12px", fontWeight:"bold"}}>{parseFloat(item.TotalItem).toFixed(2)}</td>
                        <td  style={{fontSize:"12px", fontWeight:"bold"}}>{parseFloat(item.TotalPrice ).toFixed(2)}</td>
                        </tr>
                      ))}
                  
                  </tbody>
                  <tfoot style={{position:"sticky", bottom:"0", background:"#ccc"}}>
                     {/* Total Row */}
                      <tr  >
                      <td colSpan={6} style={{ textAlign: "right", fontSize: "12px"  , fontWeight: "bold"}}>Total:</td>
                      <td style={{ fontSize: "12px", textAlign: "center" , fontWeight: "bold"}}>
                            {
                            orderCollection.reduce((sum, item) => sum + parseFloat(item.TotalOrder || 0), 0)
                            }
                      </td>
                      <td style={{ fontSize: "12px" , fontWeight: "bold"}}>
                            {
                            orderCollection.reduce((sum, item) => sum + parseFloat(item.TotalItem || 0), 0).toFixed(2)
                            }
                      </td>
                      <td style={{ fontSize: "12px" , fontWeight: "bold"}}>
                            {
                            orderCollection.reduce((sum, item) => sum + parseFloat(item.TotalPrice || 0), 0).toFixed(2)
                            }
                      </td>
                      </tr>
                  </tfoot>
                  </table>
     
                </div>
                </div>
                        {/* Tab- 8 Disolay Charts  */}
                 <div
                  className={`tab-pane fade ${activeTab === "DisplayCharts" ? "show active" : ""}`}
                  id="DisplayCharts"  
                  role="tabpanel"
                  aria-labelledby="settings-tab"
                >
               <div  style={{ margin:"auto", minHeight:"50px",padding:"5px"}}>
                     <div className="row">
                      <div className="col-lg-3">

                      </div>
                     <div className="col-lg-3">         
                          <Controller
                          control={control}
                          name="storeid"
                          render={({ onChange }) => (
                          <Select
                          styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                          options={storeData_itemTransfer}
                          onChange={(e) => { onChange((e.value, e.label),
                          setSelectedStore_itemTransfer({ label: e.label, value: e.value}),
                          ); }}
                          value={{ label: selectedStore_itemTransfer.label ? selectedStore_itemTransfer.label : "", value: selectedStore_itemTransfer.value ? selectedStore_itemTransfer.value : 0}}                      
                          />
                          )}
                          />
                      </div>
                            <div className="col-lg-6 text-right">
                            <div className="d-flex justify-content-end align-items-center" style={{ paddingLeft: "10px" }}>
                              <div className="d-flex align-items-center">
                                <label className="mr-1 font-weight-bold" style={{minWidth:"50px"}}>From: </label>
                                <input type="date" id="txtFromDate_3" className="form-control" style={{ fontSize: "12px", height: "35px", minWidth: "240px" }} />
                              </div>
                              <div className="d-flex align-items-center">
                                <label className="mr-1 font-weight-bold" style={{minWidth:"50px"}}>To: </label>
                                <input type="date" id="txtToDate_3" className="form-control" style={{ fontSize: "12px", height: "35px", minWidth: "240px" }} />
                              </div>
                              <button type="button"  onClick={GetInvoiceTotalForCharts}  className="btn btn-primary">
                                <i className="fa fa-search"></i> Search  
                              </button>
                            </div>
                          </div>
                     </div>
                  </div>
                  <div>
                    <div className="row">
                      {chartsData.length>0 &&(
                        <>       
                           <div className="col-md-12">
                    <InvoiceLineChart data={chartsData} />  
                    </div>
                    {/* <div className="col-md-6">
                    <InvoiceBarChart data={chartsData} /> 
                    </div> */}
                        </>
                  
                      )}
                
                    </div>
                </div>
                </div>
              </div>
            </div>
           </div>
          </div>
        </div>
      </div>
      <Modal show={showModal} onHide={handleClose} dialogClassName=" custom-modal-width"  style={{ minWidth: '900px' }}>
        <Modal.Header closeButton style={{background:"rgb(60, 141, 188)", color:"white"}}>
          <Modal.Title> {item.ItemName} , Current Stock: {item.Stock}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <div className="row">
            <div className="col-md-12">
 
              <div className="checkbox-panel d-flex">
              <p style={{ marginLeft: "10px" }} className="font-weight-bold">Select Transection Type: </p>
                {options.map((option, index) => (
                  <div key={index} className="form-check me-3" style={{ marginLeft: "10px" }}>
                    <input
                      type="checkbox"
                      id={option.label}
                      className="form-check-input"
                      checked={selectedOptions.some((item) => item.value === option.value)}
                      onChange={() => handleCheckboxChange(option)}
                    />
                    <label htmlFor={option.label} className="form-check-label" style={{ paddingLeft: "8px" }}>
                      {option.label}
                    </label>
                  </div>
                ))}
              </div>
          </div>
            </div>


            <div className="row">
          <div className="col-md-6" >
            <div className=" d-flex align-items-center" style={{ paddingTop: "10px", paddingLeft: "10px" }}>
           <div style={{width:"50%"}} className=" d-flex align-items-center" >
            <label className="mr-1 font-weight-bold">From: </label>
              <div> 
              <input type="date" id="txtFromDate" className="form-control" style={{   fontSize:"12px", height:"35px", minWidth:"160px"}} />
              </div>
           </div>
           <div style={{width:"50%"}} className=" d-flex align-items-center" >
            <label className="mr-1 font-weight-bold">To: </label>
              <div> 
              <input type="date" id="txtToDate" className="form-control" style={{  fontSize:"12px", height:"35px", minWidth:"160px"}} />
              </div>
           </div>
            </div>
          </div>
          <div className="col-md-4" >
            <div className=" d-flex align-items-center" style={{ paddingTop: "10px", paddingLeft: "10px" }}>
            <label className="mr-1  font-weight-bold">Store: </label>
            <div> 
              <div>
              <select  id="dlStore" className="form-control" style={{ minWidth: "250px", fontSize:"12px" , padding:"8px", height:"35px"}}>
              {storeData.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
              </div>
            </div>
            </div>
          </div>
          <div className="col-md-2">
          <button type="button" className="btn btn-primary mt-3" onClick={loadTransactionDetails}> <i class="fa fa-search"></i> Search </button>
          </div>
            </div>

      <div className="row">
        <div className="col-md-12">
          <br></br>
        <div style={{maxHeight:"calc(100vh - 410px)", overflow:"auto", width:"97%" , margin:"auto" }}>
   
          <table className="table table-hover" style={{ margin: "auto"  , background:"white", borderCollapse:"collapse"} }>
            <thead style={{position:"sticky", top:"-0.5px"}}>
              <tr style={{ fontSize: "12px", background: "rgb(60, 141, 188)", color:"white", fontWeight: "bold" }}>
              <th style={{fontSize:"12px",  fontWeight:"bold"}}>#</th>
              <th style={{fontSize:"12px",  fontWeight:"bold"}}>Tran.Date</th>
              <th style={{fontSize:"12px",  fontWeight:"bold"}}>Purchase</th>
              <th style={{fontSize:"12px",  fontWeight:"bold"}}>Sale</th>
              <th style={{fontSize:"12px",  fontWeight:"bold"}}>Sales Return</th>
              <th style={{fontSize:"12px",  fontWeight:"bold"}}>Damage</th>
              <th style={{fontSize:"12px",  fontWeight:"bold"}}>User Name</th>
              <th style={{fontSize:"12px",  fontWeight:"bold"}}>Create On</th>
              </tr>
            </thead>

            <tbody style={{marginTop:"4px"}}>
              {itemTransferDetails.map((item, index) => (
              <tr key={index} style={{cursor:"pointer"}}>
              <td  style={{fontSize:"12px"}}>{index + 1}</td>
              <td  style={{fontSize:"12px"}}>{item.TransactionDate}</td>
              <td  style={{fontSize:"12px", background:"rgb(203 211 241 / 63%)" , fontWeight:"bold"}}>{item.Purchase}</td>
              <td  style={{fontSize:"12px",background:"rgb(243 236 201 / 63%)", fontWeight:"bold"}}>{item.Sales}</td>
              <td  style={{fontSize:"12px",background:"rgb(245 169 157 / 63%)", fontWeight:"bold"}}>{item.SalesReturn}</td>
              <td  style={{fontSize:"12px",background:"rgb(251 71 129 / 63%)", fontWeight:"bold"}}>{item.Damage}</td>
              <td  style={{fontSize:"12px"}}>{item.CreatedBy}</td>
              <td  style={{fontSize:"12px"}}>{item.CreatedDate}</td>
              </tr>
              ))}
        
            </tbody>
            <tfoot style={{position:"sticky", bottom:"-0.5px", margin:"30px"}}>
            <tr style={{ fontSize: "12px", fontWeight: "bold", background: "rgb(239, 245, 207)" }}>
              <td colSpan="2" style={{ textAlign: "center" , fontSize:"12px" ,  fontWeight:"bold" }}>Total</td>
              <td style={{ textAlign: "center", fontSize:"12px" ,  fontWeight:"bold"}}> {itemTransferDetails.reduce((total, item) => total + parseFloat(item.Purchase || 0), 0)}  </td>
              <td style={{ textAlign: "center", fontSize:"12px" ,  fontWeight:"bold"}}> {itemTransferDetails.reduce((total, item) => total + parseFloat(item.Sales || 0), 0)}</td>
              <td style={{ textAlign: "center", fontSize:"12px" ,  fontWeight:"bold"}}>{itemTransferDetails.reduce((total, item) => total + parseFloat(item.SalesReturn || 0), 0)} </td>
              <td style={{ textAlign: "center", fontSize:"12px" ,  fontWeight:"bold"}}>{itemTransferDetails.reduce((total, item) => total + parseFloat(item.Damage || 0), 0)}
              </td>
              <td colSpan="2"  style={{ textAlign: "right", fontSize:"12px" ,  fontWeight:"bold"}}>  Current Stock: {item.Stock} (All Store)</td>
           </tr>
            </tfoot>
            </table>
       </div>
        </div>

      </div>

          </div>
       
        </Modal.Body>
        <Modal.Footer>
        
            <Button variant="danger" onClick={handleClose}> 
                Close
            </Button>
      
        </Modal.Footer>
      </Modal>
      <Modal show={showTop100Modal} onHide={handleTop100Close} dialogClassName=" custom-modal-width"  style={{ minWidth: '900px' }}>
        <Modal.Body>
          <div>
            <div className="row">
              <div className="col-md-12" style={{textAlign:"center"}}>
               <span style={{fontSize:"18px"}}>{selectedEmp.MemberName}( {selectedEmp.EmpCode})</span><br>
               </br>
               <span style={{fontSize:"11px"}}>{selectedEmp.DesignationName}({selectedEmp.DepartmentName})</span><br>
               </br>
               <span  style={{fontSize:"12px"}}>{selectedEmp.CompanyName}</span>
               <br></br>
               <span>
                 Date: {moment(selectedEmp.fromDate).format("DD-MM-YYYY")}  <b>To</b>     {moment(selectedEmp.toDate).format("DD-MM-YYYY")}
               </span>
              </div>
            </div>
                <div className="row">
                  <div className="col-md-12">
                  <div style={{maxHeight:"calc(100vh - 210px)", overflow:"auto", width:"97%" , margin:"auto" }}>
                    <table className="table table-hover" style={{ margin: "auto"  , background:"white", borderCollapse:"collapse"} }>
                      <thead style={{position:"sticky", top:"-0.5px"}}>
                        <tr style={{ fontSize: "12px", background: "rgb(60, 141, 188)", color:"white", fontWeight: "bold" }}>
                        <th style={{fontSize:"12px",fontWeight:"bold"}}>#</th>
                        <th style={{fontSize:"12px",fontWeight:"bold"}}>Item Description</th>
                        <th style={{fontSize:"12px",fontWeight:"bold"}}>Unit</th>
                        <th style={{fontSize:"12px",fontWeight:"bold"}}>Qty</th>
                        <th style={{fontSize:"12px",fontWeight:"bold"}}>Rate</th>
                        <th style={{fontSize:"12px",fontWeight:"bold"}}>Amount</th>
                        <th style={{fontSize:"12px",fontWeight:"bold"}}>Benefit</th>
                        <th style={{fontSize:"12px",fontWeight:"bold"}}>Benit(%)</th>
                        <th style={{fontSize:"12px",fontWeight:"bold"}}>Transaction Date</th> 
                        </tr>
                      </thead>
                      <tbody style={{marginTop:"4px"}}>
                        {top100BDetails.map((item, index) => (
                        <tr key={index} style={{cursor:"pointer"}}>
                        <td  style={{fontSize:"12px"}}>{index + 1}</td>
                        <td  style={{fontSize:"12px"}}>{item.ItemDescription}</td>
                        <td  style={{fontSize:"12px"}}>{item.Unit}</td>
                        <td  style={{fontSize:"12px"}}>{item.DistributedQty}</td>
                        <td  style={{fontSize:"12px"}}>{(item.Rate)}</td>
                        <td  style={{fontSize:"12px"}}>{parseFloat(item.Amount).toFixed(2)}</td>
                        <td  style={{fontSize:"12px"}}>{parseFloat(item.BenefitAmount).toFixed(2)}</td>
                        <td  style={{fontSize:"12px"}}>{parseFloat(item.BenefitPercentage).toFixed(2)}</td>
                        <td  style={{fontSize:"12px"}}>{item.DistributionDate}</td>
                        </tr>
                        ))}
                      </tbody>
                      <tfoot style={{position:"sticky", bottom:"-0.5px", margin:"30px"}}>
                      <tr style={{ fontSize: "12px", fontWeight: "bold", background: "rgb(239, 245, 207)" }}>
                        <td colSpan="5" style={{ textAlign: "center" , fontSize:"12px" ,  fontWeight:"bold" }}>Total</td>
                        <td style={{ textAlign: "center", fontSize:"12px" ,  fontWeight:"bold"}}> {top100BDetails.reduce((total, item) => total + parseFloat(item.Amount || 0), 0).toFixed(2)}  </td>
                        <td style={{ textAlign: "center", fontSize:"12px" ,  fontWeight:"bold"}}> {top100BDetails.reduce((total, item) => total + parseFloat(item.BenefitAmount || 0), 0).toFixed(2)}</td>
                      <td></td>
                      <td></td>
                    </tr>
                      </tfoot>
                      </table>
                </div>
                  </div>
              </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
            <Button variant="danger" onClick={handleTop100Close}> Close </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
export default DashboardList; 