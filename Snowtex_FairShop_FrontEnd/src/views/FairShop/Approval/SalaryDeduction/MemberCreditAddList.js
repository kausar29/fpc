import React, { useState, useEffect, useContext,useRef } from "react";
import Grid from "@material-ui/core/Grid";
import { useForm, Controller } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";

import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import $ from "jquery";

//require("../FairShop/styles.css");



function MemberCreditAddList() {
    const history = useHistory();
    const nodeRef = useRef(null);
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da',textAlign:"right", borderRadius: "0.25rem", borderRadius: "0.25rem" };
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

  const [memberInfo, setMemberInfo] = useState({});
  const [memberShipNo, setMemberShipNo] = useState("");
  const [memberBalance, setMemberBalance] = useState(0);
  const [balnaceHistory, setBalnaceHistory] = useState([]);
  const [yearData, setYearData] = useState([]);
  const [selectedYear, setSelectedYear] = useState({ value: new Date().getFullYear(), label: new Date().getFullYear()});

  const [page, setPage] = useState(1);
  const countPerPage = 25;

useEffect(() => {
    let left =$(document).scrollLeft();
    let top =$(document).scrollTop(); 
    
        loadYearOptions();
        loadBalanceOptions(memberInfo.id,selectedYear.value);

    $(document).scrollLeft(left);
    $(document).scrollTop(top);
}, [page]);


const loadYearOptions = () => {
    instance.get(`common/getfsmdropdownyear`).then((res) => {
        setYearData(res.data.res);});
};


const changeTextFn=(x)=>{
    //debugger;
    if(x.length>8 && x.length<12){
        instance.post(`fsm_transaction/getmembershipinformation/${x}/0`).then((res) => {
            debugger;
            setMemberInfo(res.data.res);
            loadBalanceOptions(res.data.res.id,selectedYear.value);
            if(res.data.res.id>0)
                    setMemberShipNo(res.data.res.membershipno);
            
        });
    }
}
const loadBalanceOptions = async(x,y)=>{
    var data = {
        skip: (page - 1) * countPerPage + 1,
        take: page * countPerPage,
      };
      debugger
      await instance
        .post("fsm_members_credit/getbalancehistory/?memberid="+x+"&year="+y, data)
        .then((res) => { 
            debugger;
            setBalnaceHistory(res.data.res);
         })
        .catch((err) => { setBalnaceHistory({items:[]}); });
        }

    const columns = [       
        {
          name: "Month",
          selector: "month",
          center:true,
          sortable: true,
          style:{backgroundColor:"#64c785",color:"#fff",fontWeight:"bold"}
        },
        {
          name: "Opening status",
          center:true,
          selector: "openingstatus",
          sortable: true,
        },
        {
          name: "Behaviour",
          center:true,
          selector: "behaviour",
          style:{backgroundColor:"#64c785",color:"#fff",fontWeight:"bold"},
          sortable: true,
        },
        {
          name: "deduct status",
          center:true,
          selector:"deductstatus",
          sortable: true,
        },
        {
          name: "Balance",
          right:true,
          selector: "balance",
          style:{backgroundColor:"#98e198",color:"#fff",fontWeight:"bold"},
          sortable: true,
        }
  ];  


    function resetForm(e) {
        setMemberBalance(0);
        loadBalanceOptions(memberInfo.id,selectedYear.value);
        reset();
    }

const { register, control, handleSubmit, errors, reset, getValues } = useForm({
        mode: "onTouched",
      //  resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
});
  
const addBalanceFn = async () => 
{
    if(memberInfo.id>0 && memberBalance!=0)
        instance.post('fsm_members_credit/membercreditadd',
                 { 
                    id:memberInfo.id,
                    balance:memberBalance,
                    ssogno:1,
                    membertype:0,
                    ...globalValue
                 })
                 .then((res) => {
                                  res.data.id==1?toast.success('This "'+memberShipNo+'" balance has been added!!')
                                                :toast.warning('Please, checking your required fields');
                                    resetForm();
                                });
    else
        toast.warning('Please, checking your required fields!!');
}

    return (
        <div>
            <ToastLoad />
            <div id="accordion">
                    <div className="card-body">
                        <div className="row">
                            <div className="form-group col-md-3">
                                <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px", paddingBottom: "2px" }}>
                                    <div className="form-group col-md-12" style={{marginBottom:"0px"}}>
                                        <div className="row form-group">
                                            <label className="col-md-5 control-label" style={{color:"white",paddingTop:"10px"}}>Select Year : </label>
                                            <div className="col-md-7">
                                                <Controller
                                                    control={control}
                                                    name="yearid"
                                                    render={({ onChange }) => (
                                                        <Select
                                                            styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                            options={yearData ? yearData : []}
                                                            onChange={(val) => { onChange((val.label,val.value), 
                                                                setSelectedYear({value:val.value,label:val.label}),
                                                                loadBalanceOptions(memberInfo.id,val.value));
                                                            }}
                                                            value={{ label:selectedYear.label, value: selectedYear.value}}
                                                            />
                                                    )}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px", paddingBottom: "2px" }}>
                                    <div className="form-group col-md-12" style={{marginBottom:"0px"}}>
                                        <div className="row form-group">
                                            <label className="col-md-5 control-label required" style={{color:"white"}}>Member Ship ID : </label>
                                            <div className="col-md-7">
                                                <input type="text" style={inputStyle} onChange={(e) => { setMemberShipNo(e.target.value); changeTextFn(e.target.value);}} value={memberShipNo} />
                                            </div>
                                        </div>
                                        <div className="row form-group">
                                            <label className="col-md-5 control-label" style={{color:"white"}}>Member Name : </label>
                                            <label className="col-md-7 control-label" style={{color:"white"}}>{memberInfo.membername} </label>
                                        </div>
                                        <div className="row form-group">
                                            <label className="col-md-5 control-label" style={{color:"white"}}>Mobile Number : </label>
                                            <label className="col-md-7 control-label" style={{color:"white"}}>{memberInfo.mobilenumber} </label>
                                        </div>
                                        <div className="row form-group">
                                            <label className="col-md-5 control-label" style={{color:"white"}}>Member Address : </label>
                                            <label className="col-md-7 control-label" style={{color:"white"}}>{memberInfo.address} </label>
                                        </div>
                                        <div className="row form-group">
                                            <label className="col-md-5 control-label required" style={{color:"white"}}>Add Credit (Tk.) : </label>
                                            <div className="col-md-7">
                                                <input type="number" style={inputStyle} onChange={(e) => { setMemberBalance(e.target.value);}} value={memberBalance} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="row" style={{ backgroundColor: "#006880",marginTop:"10px", paddingTop: "10px", paddingBottom: "2px" }}>
                                    <div className="form-group col-md-12" style={{marginBottom:"0px"}}>
                                        <div className="row form-group">
                                            <div className="col-md-12">
                                                <ul className="list-inline m-0">
                                                    <li className="list-inline-item pull-left">
                                                        <button type="reset" onClick={resetForm} className="btn btn-danger" data-toggle="tooltip" data-placement="Reset" title="Reset" ><i className="fa fa-repeat"> </i> Clear</button>
                                                    </li>
                                                    <li className="list-inline-item pull-right">
                                                        <button type="submit" className="btn btn-success" data-toggle="tooltip" data-placement="top" title="Save" onClick={addBalanceFn}><i className="fa fa-plus"></i> Add Balance</button>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group col-md-9">
                                <div className="form-group col-md-12">
                                    <div className="tab-content">
                                        <div className="tab-pane fade show active" id="home" style={{ marginTop: "0px" }}>
                                            <h2 className="text-center" 
                                                style={{
                                                        backgroundColor:"#98e198",
                                                        padding:"10px 10px 10px 15px",
                                                        color:"#fff",fontWeight:"bold",
                                                        fontSize:"25px"
                                                    }}
                                            >Balance Transaction History</h2>
                                            <Grid container spacing={1}>
                                                <Grid item xs={12}>
                                                    {balnaceHistory?.items ? (
                                                        <DataTable
                                                        style={{ overflow: "scroll" }}
                                                        title="Invoice Number List"
                                                        columns={columns}
                                                        data={balnaceHistory.items}
                                                        highlightOnHover
                                                        pagination
                                                        paginationServer
                                                        paginationTotalRows={balnaceHistory.totalCount}
                                                        paginationPerPage={countPerPage}
                                                        touchScrollEnabled={true}
                                                        paginationComponentOptions={{
                                                            noRowsPerPage: true,
                                                        }}
                                                        onChangePage={(page) => {
                                                            setPage(page);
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
                                        </div>
                                    </div>
                                    
                                </div>
                            </div>
                        </div>
                    </div>
            </div >
        </div >
    )
}

export default MemberCreditAddList;