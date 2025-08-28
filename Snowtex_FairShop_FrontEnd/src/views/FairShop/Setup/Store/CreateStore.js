import React, { useContext, useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import Select from "react-select";
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useHistory } from 'react-router';
import { toast } from 'react-toastify';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import $ from "jquery";

function CreateStore() {
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const globalValue = useContext(GlobalValue);

    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 

            getDate();
            loadParentOptions();
            //loadHierarchyOptions();
            

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, []);

    const history = useHistory();
    const [parentData, setParentData] = useState([]);
    const [selectedParent, setSelectedParent] = useState({ value: 0, label: "" });


    // const [hierarchyData, setHierarchyData] = useState([]);
    // const [selectedHierarchy, setSelectedHierarchy] = useState({ value: 0, label: "" });


    const [lockDate, setLockDate] = useState(null);
    const [jointDate, setJointDate] = useState(null);
    const [terminateDate, setTerminateDate] = useState(null);
    const getDate = () => {
        // '2021-11-28'
        let d = new Date();
        d.setDate(d.getDate());

        let month = String(d.getMonth() + 1);
        let day = String(d.getDate());
        const year = String(d.getFullYear());

        if (month.length < 2) month = "0" + month;
        if (day.length < 2) day = "0" + day;

        const today = `${year}-${month}-${day}`;
        setJointDate(today);
        setLockDate(today);
        setTerminateDate(null);
    };



    const loadParentOptions = () => {
        //debugger
        instance
            .post(`common/getdropdownfsmstore`)
            .then((res) => {
                setParentData(res.data.res);
                // console.log(res.data.res);
            });
    };

    // const loadHierarchyOptions = () => {
    //     //debugger
    //     instance
    //         .post(`common/getdropdownfsmgroupwisehierarchy/store`)
    //         .then((res) => {
    //             setHierarchyData(res.data.res);
    //             // console.log(res.data.res);
    //         });
    // };

    const schema = Yup.object().shape({
        id: Yup.string(),
        groupcode: Yup.string().required('Invoice Code is required'),
        storeshortname: Yup.string().required('Store short Name is required'),
        storename: Yup.string().required('Store Name is required'),
        storebnname: Yup.string(),
        storeaddress:Yup.string(),
        storebnaddress:Yup.string(),
        storemobileno:Yup.string(),
        storephoneno:Yup.string(),
        storeemailid:Yup.string(),
        storewebsite:Yup.string(),
        storelogo:Yup.string(),
        parentid:Yup.string(),
        //hierarchyid:Yup.string().required('Hierarchy Name is required'),
        lockdate:Yup.string().required('Lock Date is required'),
        jointdate:Yup.string().required('Join Date is required'),
        terminatedate:Yup.string()
    });
    function resetForm(e) {
        // e.preventDefault();
        setSelectedParent({ value: 0, label: "" });
        //setSelectedHierarchy({ value: 0, label: "" });
        getDate();
        // setFromDate(null);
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

 //toast.success(`Test`)

        debugger;
        data.id = 0;
        data.active = 1;
        data.ssogno = 0;
        data.lockdate=lockDate;
        data.jointdate=jointDate;
        data.terminatedate=terminateDate;
        data.parentid = selectedParent.value;
        //data.hierarchyid = selectedHierarchy.value;
        var fdata = { ...data, ...globalValue }; 

        await instance.post('fsm_store/createupdate', JSON.stringify(fdata))
            .then(res => (res.data.res.id > 0 ? toast.success(res.data.res.result) : toast.warning(res.data.res.result)), reset())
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
                                <label className="col-md-3  control-label required">code:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="groupcode" placeholder="Enter invoice code" ref={register} />
                                    {errors.groupcode && <span style={{ color: "hotpink" }}>{errors.groupcode.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required">Short Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storeshortname" placeholder="Enter short name" ref={register} />
                                    {errors.storeshortname && <span style={{ color: "hotpink" }}>{errors.storeshortname.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required">Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storename" placeholder="Enter store Name" ref={register} />
                                    {errors.storename && <span style={{ color: "hotpink" }}>{errors.storename.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Bangla Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storebnname" placeholder="Enter store bangla name" ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Address:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storeaddress" placeholder="Enter store address" ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Bangla Address:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storebnaddress" placeholder="Enter store bangla address" ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Mobile No:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storemobileno" placeholder="Enter mobile no." ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Phone No:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storephoneno" placeholder="Enter phone no." ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Website:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storewebsite" placeholder="Enter website." ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Logo:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storelogo" placeholder="Enter logo." ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Email:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storeemailid" placeholder="Enter email address " ref={register} />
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
                                                styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                options={parentData ? parentData : []}
                                                onChange={(val) => { onChange((val.value, val.label), setSelectedParent({ label: val.label, value: val.value })); }}
                                                value={{ label: selectedParent.label ? selectedParent.label : "", value: selectedParent.value ? selectedParent.value : "" }}
                                            />
                                        )}
                                    />
                                </div>
                            </div>

                            {/* <div className="row form-group" >
                                <label className="col-md-3  control-label required">Hierarchy:</label>
                                <div className="col-md-8">
                                    <Controller
                                        control={control}
                                        name="hierarchyid"
                                        render={({ onChange }) => (
                                            <Select
                                                styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                options={hierarchyData ? hierarchyData : []}
                                                onChange={(val) => { onChange((val.value, val.label), setSelectedHierarchy({ label: val.label, value: val.value })); }}
                                                value={{ label: selectedHierarchy.label ? selectedHierarchy.label : "", value: selectedHierarchy.value ? selectedHierarchy.value : "" }}
                                            />
                                        )}
                                        rules={{ required: "Please Select" }}
                                    />
                                </div>
                            </div> */}

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required">Join Date:</label>
                                <div className="col-md-8 ">
                                    <input type="date" style={inputStyle} name="jointdate" defaultValue={jointDate} onChange={(e) => { setJointDate(e.target.value); }} ref={register} />
                                    {errors.jointdate && <span style={{ color: "hotpink" }}>{errors.jointdate.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group required" >
                                <label className="col-md-3  control-label">Lock Date:</label>
                                <div className="col-md-8 ">
                                    <input type="date" style={inputStyle} name="lockdate" defaultValue={lockDate} onChange={(e) => { setLockDate(e.target.value); }} ref={register} />
                                    {errors.lockdate && <span style={{ color: "hotpink" }}>{errors.lockdate.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Termination Date:</label>
                                <div className="col-md-8 ">
                                    <input type="date" style={inputStyle} name="terminatedate" defaultValue={terminateDate} onChange={(e) => { setTerminateDate(e.target.value); }} ref={register} />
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

export default CreateStore
