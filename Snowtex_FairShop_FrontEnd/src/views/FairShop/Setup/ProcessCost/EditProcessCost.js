import React, { useContext, useEffect, useState } from 'react';
import { useForm,Controller } from 'react-hook-form';
import  Select from "react-select";
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useHistory, useParams } from 'react-router';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import LoaderBar from 'src/reusable/LoaderBar';
import $ from "jquery";

function EditProcessCost() {
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const globalValue = useContext(GlobalValue);
    const history = useHistory();
    const backToList = () => {
        history.goBack();
        reset();

    }
    const { Id } = useParams();

    var initialValue = {
        id: 0,
        name: '',
        serialno:0,
        calculatedvalue:0,
        calculatedoperator:1
    }
    const [editdata, seteditdata] = useState(initialValue);

    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 
       
            GetByID();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, []);

    const GetByID = async () => {
        const result = await instance.post(`fsm_processingcostname/getbyid/${Id}`);
        seteditdata(result.data.res);
    };
    
    const schema = Yup.object().shape({
        id: Yup.string(),
        name: Yup.string().required('Poly Size Name is required'),
        calculatedvalue:Yup.string(),
        serialno:0
    });
    
    const { register,control, handleSubmit, errors, reset } = useForm({  resolver: yupResolver(schema) });

    const onSubmit = async (data) => {
        
        data.active = 1;
        data.ssogno=0;
        data.calculatedoperator=editdata.calculatedoperator;

        var fdata = { ...data, ...globalValue };
        //console.log(fdata);
        await instance.post('fsm_processingcostname/createupdate', JSON.stringify(fdata))
            .then(res => history.goBack())
            .catch(error => console.log(error))
            .finally(reset());
    }


    return (
        <div>
            {editdata.id > 0
                ? (
                    <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
                        <div className="row ">
                            <input type="hidden" name="id" defaultValue={editdata.id} ref={register} />
                            <div className="col-md-5">
                                <div className="form-horizontal">
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required">Poly Size Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="name" defaultValue={editdata.name} placeholder="Enter Poly Size Name" ref={register} />
                                            {errors.name && <span style={{ color: "hotpink" }}>{errors.name.message}</span>}
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Serial No:</label>
                                        <div className="col-md-8 ">
                                            <input type="number" style={inputStyle} name="serialno"  defaultValue={editdata.serialno} min="0" step="1" ref={register} />
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Cost Amount:</label>
                                        <div className="col-md-8 ">
                                            <input type="float" style={inputStyle} name="calculatedvalue"  defaultValue={editdata.calculatedvalue} min="0" step=".1" ref={register} />
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className="row form-group">
                            <div className="col-lg-5 ">
                                <ul className="list-inline m-0 pull-right">
                                    <li className="list-inline-item">
                                        <button type="submit" className="btn btn-primary" data-toggle="tooltip" data-placement="top" title="Save"><i className="fa fa-floppy-o"></i> Update</button>
                                    </li>
                                    <li className="list-inline-item">
                                        <button type="button" onClick={backToList} className="btn btn-info" data-toggle="tooltip" data-placement="Back" title="Close" ><i className="fa fa-arrow-left"> </i> Back</button>
                                    </li>
                                </ul>

                            </div>

                        </div>
                    </form>) : (
                    <LoaderBar />
                )}
        </div>
    )
}

export default EditProcessCost
