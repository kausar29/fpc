import React, { useState, useEffect, useContext,useRef,Fragment } from "react";
import { useForm, Controller } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";

import LoaderBar from "src/reusable/LoaderBar";
import $ from "jquery";

function YearlyClosing() {
    const history = useHistory();
    
    const labelStyle = { marginTop:"3%",color:"white" };
    
    const globalValue = useContext(GlobalValue);

    const [yearData, setYearData] = useState([]);
    const [selectedYear, setSelectedYear] = useState({ value: 0, label: ''});    
    const [loadingBarYesNo, setLoadingBarYesNo] = useState(0);
  

    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 
        
            loadYearOptions();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, []);

    const loadYearOptions = () => {
        setLoadingBarYesNo(1);
        instance.get(`common/getfsmdropdownyear?year=-1`).then((res) => {
            setYearData(res.data.res);});
            setLoadingBarYesNo(0);
    };

    const loadGetYearFn = (x) => {
        console.log(globalValue);
        debugger;
        setLoadingBarYesNo(1);
        instance.post(`fsm_members_credit/getyearclosing/?year=${x}&userid=${globalValue.userid}&adloginid=${globalValue.adloginid}`).then((res) => {
            setLoadingBarYesNo(0);
            res.data.id==1?toast.success('This "'+x+'" has been closed!!'):toast.warning('This "'+x+'" already existed!!');
        });
    };

    
  const { register, control, handleSubmit, errors, reset, getValues } = useForm({
    mode: "onTouched",
    //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    });

    return (
        <div>
            <ToastLoad />
            <div id="accordion">
                <div className="card-body">
                        <div className="row">         
                        { loadingBarYesNo==0?( <div className="form-group col-md-12" style={{ backgroundColor: "#006880", paddingTop: "50px", paddingBottom: "40px" }}>                           
                                <div className="row form-group" >
                                    <div className="form-group col-md-3"></div>
                                    <div className="form-group col-md-4">
                                        <div className="row">
                                            <div className="col-lg-8 text-right">
                                                <label className="control-label" style={labelStyle}>Select Your Closing Year : </label>
                                            </div>
                                            <div className="col-lg-4">
                                            <Controller
                                                control={control}
                                                name="yearid"
                                                render={({ onChange }) => (
                                                    <Select
                                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                        options={yearData ? yearData : []}
                                                        onChange={(val) => { onChange((val.label,val.value), 
                                                            setSelectedYear({value:val.value,label:val.label}));
                                                            loadGetYearFn(val.value);
                                                        }}
                                                        value={{ label:selectedYear.label, value: selectedYear.value}}
                                                        />
                                                )}
                                            />
                                            </div>
                                        </div>
                                    </div>                 
                                </div>
                            </div>):( <LoaderBar /> )
                            }
                        </div>
                </div>
            </div >
        </div >
    )
}

export default YearlyClosing;