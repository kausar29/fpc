import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useHistory } from 'react-router';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import { toast } from 'react-toastify';


function CreateFloor() {

    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const globalValue = useContext(GlobalValue);


    const history = useHistory();


    const schema = Yup.object().shape({
        id: Yup.string(),
        floorname: Yup.string()
            .required('Floor Name is required'),
        floornamealias1: Yup.string(),
        floornamealias2: Yup.string(),
        floornamealias3: Yup.string(),
        remarks: Yup.string()

    });
    function resetForm(e) {
        e.preventDefault();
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

        var fdata = { ...data, ...globalValue };

        //console.log(fdata);

        await instance.post('Floor/CreateUpdate', JSON.stringify(fdata))
            .then(res => (res.data.res == "Duplicate found" ? toast.success(res.data.res) : toast.success("Saved")), reset())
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
                                <label className="col-md-3  control-label required"  >Floor Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="floorname" placeholder="Enter Floor Name" ref={register} />
                                    {errors.floorname && <span style={{ color: "hotpink" }}>{errors.floorname.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Floor Name Alias 1:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="floornamealias1" placeholder="Enter Floor Name Alias 1" ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Floor Name Alias 2:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="floornamealias2" placeholder="Enter Floor Name Alias 2" ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Floor Name Alias 3:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="floornamealias3" placeholder="Enter Floor Name Alias 3" ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Remarks:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="remarks" placeholder="Enter Remarks" ref={register} />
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

export default CreateFloor
