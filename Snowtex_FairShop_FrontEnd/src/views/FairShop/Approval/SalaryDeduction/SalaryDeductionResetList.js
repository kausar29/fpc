import React, { useState, useEffect, useContext } from "react";
import Grid from "@material-ui/core/Grid";
import { useForm, Controller } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import moment from "moment";

import LoaderBar from "src/reusable/LoaderBar";

import DataTable from "react-data-table-component";
import $ from "jquery";

function SalaryDeductionResetList() {
    const history = useHistory();
    
    const labelStyle = { marginTop:"7%",color:"white" };
    const inputStyle = { width: '100%', height: "37px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const customStyles = { headCells: { style: {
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

 const [payrollData, setPayrollData] = useState([]);
 const [selectedPayroll, setSelectedPayroll] = useState({ value: 0, label: ""});
 const [yearData, setYearData] = useState([]);
 const [selectedYear, setSelectedYear] = useState({ value: new Date().getFullYear(), label: new Date().getFullYear()});
 const [monthData, setMonthData] = useState([]);
 const [selectedMonth, setSelectedMonth] = useState({ value: new Date().getMonth()+1, label: new Date().toLocaleString('en-EN', { month: "long" })});
  const [invoiceData, setInvoiceData] = useState([]);
  const [memberShipNo, setMemberShipNo] = useState('');
  const [checkbox, setcheckbox] = useState(false);
  
  const [page, setPage] = useState(1);
  const countPerPage = 10;

    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 

            loadYearOptions();
            loadMonthOptions();
            loadPayrollOptions();
            loadInvoiceOptions();
            //setInvoiceData({items:[]});

      $(document).scrollLeft(left);
      $(document).scrollTop(top);
    }, [page]);

    const loadYearOptions = () => {
        instance.get(`common/getfsmdropdownyear`).then((res) => {
            setYearData(res.data.res);});
    };
    const loadMonthOptions = () => {
        instance.post(`common/getfsmdropdownmonth`).then((res) => {
            setMonthData(res.data.res);});
    };
    const loadPayrollOptions = () => {
        instance.post(`employee/getdropdownpayroll`).then((res) => {
            setPayrollData(res.data.res);});
    };
    const loadInvoiceOptions = async()=>
    {
        var data = {
            skip: (page - 1) * countPerPage + 1,
            take: page * countPerPage,
          };
         // debugger
          await instance
            .post("fsm_members_credit/getall/?payrollid="+selectedPayroll.value+"&year="+selectedYear.value
            +"&month="+selectedMonth.value+"&userid="+globalValue.userid+"&adloginid="+globalValue.adloginid
            +"&membershipno="+memberShipNo+"&yesno="+checkbox, data)
            .then((res) => { 
                //debugger;
                setInvoiceData(res.data.res);
             })
            .catch((err) => { setInvoiceData({}); });
    }
    
    const columns = [       
        {
          name: "Member Ship No",
          selector: "membershipno",
          center:true,
          sortable: true,
          style:{backgroundColor:"#64c785",color:"#fff",fontWeight:"bold"},
          width:"130px"
        },
        {
          name: "Employee Name",
          selector: "membername",
          sortable: true,
        },
        {
          name: "Designation",
          selector: "designationname",
          sortable: true,
        },
        {
          name: "Date of Join",
          selector:row => (moment(row.doj).format("DD-MM-yyyy")),
          width:"120px",
          sortable: true,
        },
        {
          name: "Address",
          selector: "address",
          sortable: true,
        },
        {
          name: "Department",
          selector: "departmentname",
          sortable: true,
        },
        {
          name: "Section",
          selector: "sectionname",
          sortable: true,
        },
       {
        name: "Deduct Amount",
        selector: "totalamount",
        center:true,
        sortable: true,
        style:{backgroundColor:"#64c785",fontWeight:"bold",padding:"0px;",margin:"0px;"},
        width:"120px",
        selector: (props) => {
        return props.issalary===1? (<input className={"text-right"}
         style={{width:"100px"}} 
         defaultValue={props.dueamount } 
         type="float" 
         onChange={(e) => { UpdateBalanceFn(e.target.value,props); }}
         />):(props.dueamount);
      },
    },   
       {
        name: "Updated",
        sortable: false,
        center:true,
        width:"120px",
        selector: (row) => (
            <div className="pull-right">
                <ul className="list-inline m-0">
                    <li className="list-inline-item" style={{margin:"0px"}}>
                        <button
                        className={"btn btn-success btn-sm rounded-0"}
                        onClick={() => handleApproved(row)}
                        type="button"
                        data-toggle="tooltip"
                        data-placement="top"
                        title="Updated"
                        > {row.dueamount} <i className="fa fa-save"></i>
                        </button></li>                
                </ul>
            </div>
        ),
    },
  ];  

    const { register, control, handleSubmit, errors, reset, getValues } = useForm({
        mode: "onTouched",
    //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    });

    const handleApproved=(row)=>
    { 
        debugger;
        if(row.dueamount>=0 && row.dueamount<=row.balance)
            instance.post('fsm_members_credit/createupdate', { ...row, ...globalValue }).then((res) => {
                debugger;
                res.data.id==1?toast.success('This "'+row.membershipno+'" has been updated!!'):toast.warning('This "'+row.membershipno+'" already existed!!');
                loadInvoiceOptions();
            });
        else
            toast.warning('Invalid amount ('+row.dueamount+') !!');
    }

    const UpdateBalanceFn = async (val,row) => {
        row.dueamount=val;
        if(val<0 || val>row.balance)
            toast.warning('Invalid amount ('+val+') !!');
    }
    const lockedSubmitFn=()=>{

    }

    return (
        <div>
            <ToastLoad />
            <div id="accordion">
                <div className="card-body">
                        <div className="row">         
                            <div className="form-group col-md-12" style={{ backgroundColor: "#006880", paddingTop: "10px", paddingBottom: "2px" }}>                           
                                <div className="row form-group" >
                                    <div className="form-group col-md-3">
                                        <div className="row">
                                            <div className="col-lg-5 text-right">
                                                <label className="control-label" style={labelStyle}>
                                                    <input type="checkbox"
                                                        onChange={(e)=>{  setcheckbox(e.target.checked);}}
                                                        defaultChecked={checkbox}
                                                        title="Generating salary deduction"
                                                        style={{ marginRight: "10px"}} /> Select Payroll : </label>
                                            </div>
                                            <div className="col-lg-7">
                                            <Controller
                                                control={control}
                                                name="payrollid"
                                                render={({ onChange }) => (
                                                    <Select
                                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                        options={payrollData ? payrollData : []}
                                                        onChange={(val) => { onChange((val.value, val.label), 
                                                            setSelectedPayroll({ label: val.label, value: val.value}));
                                                           // loadGetPayroll(val);
                                                        }}
                                                        value={{ label: selectedPayroll.label ? selectedPayroll.label : "", value: selectedPayroll.value ? selectedPayroll.value : ""}}
                                                        />
                                                )}
                                            />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group col-md-2">
                                        <div className="row">
                                            <div className="col-lg-6 text-right">
                                                <label className="control-label" style={labelStyle}>Select Year : </label>
                                            </div>
                                            <div className="col-lg-6">
                                            <Controller
                                                control={control}
                                                name="yearid"
                                                render={({ onChange }) => (
                                                    <Select
                                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                        options={yearData ? yearData : []}
                                                        onChange={(val) => { onChange((val.label,val.value), 
                                                            setSelectedYear({value:val.value,label:val.label}));
                                                           // loadGetPayroll(val);
                                                        }}
                                                        value={{ label:selectedYear.label, value: selectedYear.value}}
                                                        />
                                                )}
                                            />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group col-md-3">
                                        <div className="row">
                                            <div className="col-lg-5 text-right">
                                                <label className="control-label" style={labelStyle}>Select Month : </label>
                                            </div>
                                            <div className="col-lg-7">
                                            <Controller
                                                control={control}
                                                name="monthid"
                                                render={({ onChange }) => (
                                                    <Select
                                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                        options={monthData ? monthData : []}
                                                        onChange={(val) => { onChange((val.label,val.value), 
                                                            setSelectedMonth({value:val.value,label:val.label}));
                                                           // loadGetPayroll(val);
                                                        }}
                                                        value={{ label:selectedMonth.label, value: selectedMonth.value}}
                                                        />
                                                )}
                                            />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group col-md-3">
                                        <div className="row">
                                            <div className="col-lg-5 text-right">
                                                <label className="control-label" style={labelStyle}>Membership no : </label>
                                            </div>
                                            <div className="col-lg-7">
                                                <input type="text" style={inputStyle} onChange={(e) => { setMemberShipNo(e.target.value);}} value={memberShipNo} />
                                            </div>
                                        </div>
                                    </div>                                             
                                    <div className="col-md-1 text-center" style={{padding:"0px"}}>
                                        <button type="submit"
                                            style={{marginTop:"1px", }}
                                            onClick={ (e)=>{ loadInvoiceOptions(); }}
                                            class="btn btn-primary"
                                            title="Search">
                                            <i class="fa fa-search"></i>Search
                                        </button>
                                    </div>  
                                    <Grid container spacing={1}>
                                    <Grid item xs={12}>
                                        {invoiceData?.items ? (
                                            <DataTable
                                            style={{ overflow: "scroll" }}
                                            title="Invoice Number List"
                                            columns={columns}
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
                                </div>
                            </div>
                        </div>
                </div>
            </div >
        </div >
    )
}

export default SalaryDeductionResetList;