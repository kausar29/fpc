import React, { useState, useEffect, useContext} from "react";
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

function SalaryDeductionLockedList() {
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
    const loadInvoiceOptions = async()=>{
        var data = {
            skip: (page - 1) * countPerPage + 1,
            take: page * countPerPage,
          };
         // debugger
          await instance
            .post("fsm_members_credit/getall/?payrollid="+selectedPayroll.value+"&year="+selectedYear.value
            +"&month="+selectedMonth.value+"&userid="+globalValue.userid+"&adloginid="+globalValue.adloginid
            +"&membershipno="+memberShipNo, data)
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
          style:{backgroundColor:"#64c785",color:"#fff",fontWeight:"bold"},
          width:"130px",
          sortable: true,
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
          sortable: true,
          width:"120px",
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
          //style:{backgroundColor:"red"},
          selector: "sectionname",
          sortable: true,
        },
       {
        name: "Amount",
        selector: "balance",
        right:true,
        width:"100px",
        style:{backgroundColor:"#64c785",color:"#fff",fontWeight:"bold"},
        sortable: true
      } ,
    //   {
    //    name: "Status",
    //    center:true,
    //    width:"50px",
    //    style:{backgroundColor:"#ff4d4fc2",color:"#fff",fontWeight:"bold"},
    //    sortable: true,
    //    selector: (row) => {
    //     return  row.locked==1?(<i className="fa fa-check"></i>) :(<i className="fa fa-times"></i>);
    //     } 
    //  }     
  ];  

    const { register, control, handleSubmit, errors, reset, getValues } = useForm({
        mode: "onTouched",
    //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    });

    const lockedSubmitFn=()=>{
        let mgsTxt=memberShipNo!=''?(" "+memberShipNo+" "): selectedPayroll.label + " (" +selectedMonth.label+" - "+selectedYear.label+") ";
        instance.post('fsm_members_credit/approvingupdated', 
        { 
            id:selectedPayroll.value, 
            year:selectedYear.value,
            month:selectedMonth.value, 
            DataList:invoiceData.items,
            allyesno:checkbox,        
             ...globalValue }).then((res) => {
            res.data.id==1?toast.success('This "'+mgsTxt+'" has been approved!!')
                          :res.data.id==100?toast.warning(res.data.result)
                                            :toast.warning('This "'+mgsTxt+'" already existed!!');
            loadInvoiceOptions();
        })
        .catch((err) => { toast.warning(err); });;  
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
                                                <label className="control-label" style={labelStyle}>Select Payroll : </label>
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
                                                onChangePage={(page) => {
                                                    setPage(page);
                                                // loadInvoiceOptions();
                                                }}
                                                customStyles={customStyles}
                                                noHeader={true}
                                                />
                                            ) : (
                                                <LoaderBar />
                                            )}
                                        <br />
                                        </Grid>
                                    </Grid> 
                                         
                                    <div className="col-md-1" style={{color:"#fff",padding:"10px"}}>
                                        <input type="checkbox"
                                            onChange={(e)=>{  setcheckbox(e.target.checked);}}
                                            defaultChecked={checkbox}
                                            style={{ marginRight: "10px"}}
                                        />{" "} Select All
                                    </div>                                    
                                    <div className="col-md-2 text-center" style={{padding:"0px"}}>
                                        <button type="submit"
                                            style={{marginTop:"1px", }}
                                            onClick={ (e)=>{ lockedSubmitFn(); }}
                                            class="btn btn-success"
                                            title="Search">
                                            <i class="fa fa-lock"></i> Locked
                                        </button>
                                    </div>                           
                                </div>
                            </div>
                        </div>
                </div>
            </div >
        </div >
    )
}

export default SalaryDeductionLockedList;