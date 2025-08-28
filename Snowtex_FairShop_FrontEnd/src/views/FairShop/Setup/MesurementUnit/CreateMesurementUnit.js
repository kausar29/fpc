import React, { useContext, useState,useEffect } from 'react';
import { useForm,Controller } from 'react-hook-form';
import  Select from "react-select";
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useHistory } from 'react-router';
import { toast } from 'react-toastify';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import $ from "jquery";

function CreateMesurementUnit() {
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const globalValue = useContext(GlobalValue);

    useEffect(() => { 
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 

            loadParentOptions();
            loadCalculatedOperatorOptions();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
     }, []);

    const history = useHistory();
    const [parentData,setParentData]=useState([]);
    const [selectedParent, setSelectedParent] = useState({ value: 0, label: ""});
    
    const [calculatedOperatorData,setCalculatedOperatorData]=useState([]);
    const [selectedCalculatedOperator, setSelectedCalculatedOperator] = useState({ value: 3, label: "Multiply (*)"});
    
    const loadParentOptions = () => {
        //debugger
         instance
          .post(`common/getdropdownfsmmesurementunit`)
          .then((res) => {
            setParentData(res.data.res);
           // console.log(res.data.res);
          });
      };
      const loadCalculatedOperatorOptions = () => {
          //debugger
           instance
            .post(`common/getdropdownfsmcalculatedoperator`)
            .then((res) => {
                setCalculatedOperatorData(res.data.res);
             // console.log(res.data.res);
            });
        };

    const schema = Yup.object().shape({
        id: Yup.string(),
        name: Yup.string().required('Mesurement Unit Name is required'),
        bnname:Yup.string(),
        shortname: Yup.string().required('Mesurement Unit Short Name is required'),
        bnshortname:Yup.string(),
        parentid:Yup.string(),
        calculatedoperator:Yup.string(),
        calculatedvalue:Yup.string()
    });
    function resetForm(e) {
       // e.preventDefault();
       setSelectedParent({value: 0, label: ""});
       setSelectedCalculatedOperator({value: 3, label: "Multiply (*)"});
        reset();

    }
    const backToList = () => {
        history.goBack();
        reset();

    }

    const { register, control, handleSubmit, errors, reset } = useForm({
        mode: 'onTouched',
        resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false })
    });

    const onSubmit = async (data) => {
        debugger;
        data.id = 0;
        data.active = 1;
        data.ssogno=0;
        data.calculatedvalue=data.calculatedvalue==0?1:data.calculatedvalue;
        data.parentid=selectedParent.value;
        data.calculatedoperator=selectedCalculatedOperator.value;
        var fdata = { ...data, ...globalValue };

        await instance.post('fsm_mesurementunt/createupdate', JSON.stringify(fdata))
            .then(res => (res.data.res.id > 0? toast.success(res.data.res.result) : toast.warning(res.data.res.result)), reset())
            .catch(error => console.log(error))
    }

    return (
        <div>
            <ToastLoad />
            <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
                <div className="row ">
                    <div className="col-md-5">
                        <div className="form-horizontal">
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required">Short Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="shortname" placeholder="Enter Measurement Unit Short Name" ref={register} />
                                    {errors.shortname && <span style={{ color: "hotpink" }}>{errors.shortname.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Bangla Short Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="bnshortname" placeholder="Enter Measurement Unit Bangla Short Name" ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required">Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="name" placeholder="Enter Measurement Unit Name" ref={register} />
                                    {errors.name && <span style={{ color: "hotpink" }}>{errors.name.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Bangla Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="bnname" placeholder="Enter Measurement Unit Bangla Name" ref={register} />
                                </div>
                            </div>
              
                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Parent:</label>
                                <div className="col-md-8">
                                <Controller
                                    control={control}
                                    name="parentid"
                                    render={({ onChange }) => (
                                        <Select
                                        // cacheOptions
                                        // defaultOptions
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        //getOptionLabel={(e) => e.label}
                                        //getOptionValue={(e) => e.value}
                                        options={parentData ? parentData : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedParent({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedParent.label ? selectedParent.label : "", value: selectedParent.value ? selectedParent.value : ""}}
                                        />
                                    )}
                                    //rules={{ required: "Please Select" }}
                                    />
                                </div>
                            </div>
              
                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Calculated Operator:</label>
                                <div className="col-md-8">
                                <Controller
                                    control={control}
                                    name="calculatedoperator"
                                    render={({ onChange}) => (
                                        <Select
                                        // cacheOptions
                                        // defaultOptions
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        //getOptionLabel={(e) => e.label}
                                        //getOptionValue={(e) => e.value}
                                        options={calculatedOperatorData ? calculatedOperatorData : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedCalculatedOperator({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedCalculatedOperator.label, value: selectedCalculatedOperator.value}}
                                        />
                                    )}
                                    //rules={{ required: "Please Select" }}
                                    />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Calculated Value:</label>
                                <div className="col-md-8 ">
                                    <input type="number" style={inputStyle} name="calculatedvalue" min="0" step="1" defaultValue={ 1} ref={register} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row form-group">
                    <div className="col-lg-5 ">
                        <ul className="list-inline m-0 pull-right">
                            <li className="list-inline-item">
                                <button type="submit" className="btn btn-primary" data-toggle="tooltip" data-placement="top" title="Save"><i className="fa fa-floppy-o"></i> Save</button>
                            </li>
                            <li className="list-inline-item">
                                <button type="reset" onClick={resetForm} className="btn btn-danger" data-toggle="tooltip" data-placement="Reset" title="Reset" ><i className="fa fa-repeat"> </i> Reset</button>
                            </li>
                            <li className="list-inline-item">
                                <button type="button" onClick={backToList} className="btn btn-info" data-toggle="tooltip" data-placement="Back" title="Close" ><i className="fa fa-arrow-left"> </i> Back</button>
                            </li>
                        </ul>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default CreateMesurementUnit
