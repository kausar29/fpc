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

function CreateProcessCost() {
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const globalValue = useContext(GlobalValue);

    useEffect(() => { 
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
     }, []);

    const history = useHistory();
    
      
    const schema = Yup.object().shape({
        id: Yup.string(),
        name: Yup.string().required('Poly Size Name is required'),
        calculatedvalue:Yup.string(),
        serialno:0
    });
    function resetForm(e) {
       // e.preventDefault();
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
        data.calculatedoperator=1;
        var fdata = { ...data, ...globalValue };

        await instance.post('fsm_processingcostname/createupdate', JSON.stringify(fdata))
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
                                <label className="col-md-3  control-label required">Poly Size Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="name" placeholder="Enter Poly Size Name" ref={register} />
                                    {errors.name && <span style={{ color: "hotpink" }}>{errors.name.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Serial No:</label>
                                <div className="col-md-8 ">
                                    <input type="number" style={inputStyle} name="serialno" min="0" step="1" defaultValue={0} ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Cost Amount:</label>
                                <div className="col-md-8 ">
                                    <input type="float" style={inputStyle} name="calculatedvalue" step="0.1" min="0"  defaultValue={0}  ref={register} />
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

export default CreateProcessCost
