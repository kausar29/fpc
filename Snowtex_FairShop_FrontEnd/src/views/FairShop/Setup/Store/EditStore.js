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

function EditStore() {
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
        groupcode: '',
        storeshortname: '',
        storename:'',
        storebnname: '',
        storeaddress:'',
        storebnaddress:'',
        storemobileno:'',
        storephoneno:'',
        storeemailid:'', 
        storewebsite:'',
        storelogo:'',
        lockdate:'',
        joindate:'',
        terminatedate:'',
        parentid:0,
       // hierarchyid:0,
    }
    const [editdata, seteditdata] = useState(initialValue);

    const [parentData,setParentData]=useState([]);
    const [selectedParent, setSelectedParent] = useState({ value: 0, label: ""});
    
    
    // const [hierarchyData,setHierarchyData]=useState([]);
    // const [selectedHierarchy, setSelectedHierarchy] = useState({ value: 0, label: ""});

    const [lockDate, setLockDate] = useState(null);
    const [jointDate, setJointDate] = useState(null);
    const [terminateDate, setTerminateDate] = useState(null);

    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 
        
            GetByID();
            loadParentOptions();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, []);

    const GetByID = async () => {
        const result = await instance.post(`fsm_store/getbyid/${Id}`);
        seteditdata(result.data.res);
        debugger;
        setSelectedParent({value:result.data.res.parentid,label:result.data.res.parentname});
        //setSelectedHierarchy({value:result.data.res.hierarchyid,label:result.data.res.powername});
        setJointDate(handleDateChange(result.data.res.jointdate));
        setLockDate(handleDateChange(result.data.res.lockdate));
        setTerminateDate(result.data.res.terminatedate==null?null:handleDateChange(result.data.res.terminatedate));
    };
    const handleDateChange = (x) => {
        debugger;
        let dt= new Date(x);
        
        let month = String(dt.getMonth() + 1);
        let day = String(dt.getDate());
        const year = String(dt.getFullYear());

        if (month.length < 2) month = "0" + month;
        if (day.length < 2) day = "0" + day;
        const fdate= `${year}-${month}-${day}`;
        return fdate;
    }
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


          const schema = Yup.object().shape({id: Yup.string(),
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
    
    const { register,control, handleSubmit, errors, reset } = useForm({  resolver: yupResolver(schema) });

    const onSubmit = async (data) => {
        
        data.active = 1;
        data.ssogno=0;
        data.lockdate=lockDate;
        data.jointdate=jointDate;
        data.terminatedate=terminateDate;
        data.parentid = selectedParent.value;
      //  data.hierarchyid = selectedHierarchy.value;

        var fdata = { ...data, ...globalValue };
        //console.log(fdata);
        await instance.post('fsm_store/createupdate', JSON.stringify(fdata))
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
                                <label className="col-md-3  control-label required">code:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="groupcode" defaultValue={editdata.groupcode} placeholder="Enter invoice code" ref={register} />
                                    {errors.groupcode && <span style={{ color: "hotpink" }}>{errors.groupcode.message}</span>}
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required">Store short name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storeshortname" defaultValue={editdata.storeshortname} placeholder="Enter short name" ref={register} />
                                    {errors.storeshortname && <span style={{ color: "hotpink" }}>{errors.storeshortname.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required"> Store name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storename" defaultValue={editdata.storename} placeholder="Enter store Name" ref={register} />
                                    {errors.storename && <span style={{ color: "hotpink" }}>{errors.storename.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Store bangla name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storebnname" defaultValue={editdata.storebnname} placeholder="Enter store bangla name" ref={register} />
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Store address:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storeaddress" defaultValue={editdata.storeaddress} placeholder="Enter store address" ref={register} />
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Bangla address:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storebnaddress" defaultValue={editdata.storebnaddress} placeholder="Enter store bangla address" ref={register} />
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Store mobile:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storemobileno" defaultValue={editdata.storemobileno} placeholder="Enter mobile no." ref={register} />
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Store Phone:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storephoneno" defaultValue={editdata.storephoneno} placeholder="Enter phone no." ref={register} />
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Store website:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storewebsite" defaultValue={editdata.storewebsite} placeholder="Enter website." ref={register} />
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Store Logo:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storelogo" defaultValue={editdata.storelogo} placeholder="Enter logo." ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Store email:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="storeemailid" defaultValue={editdata.storeemailid} placeholder="Enter email address " ref={register} />
                                </div>
                            </div>


                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Parent name:</label>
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
                                <label className="col-md-3  control-label">Hierarchy name:</label>
                                <div className="col-md-8">
                                    <Controller
                                        control={control}
                                        name="hierarchyid"
                                        defaultValue={editdata.hierarchyid}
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

export default EditStore
