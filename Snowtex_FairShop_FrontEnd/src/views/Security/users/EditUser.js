import React, { useContext, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from "moment";
import instance from '../../../axios/axiosHeader';
import 'moment';
import { useHistory, useParams  } from 'react-router';
import { toast } from 'react-toastify';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import Select from "react-select";
import makeAnimated from "react-select/animated";
import {BulkDataToStringFn,StringToBulkDataFn} from "src/CommonFunction";
import $ from "jquery";


function CreateUser() {  
    const animatedComponents = makeAnimated();
    const ClearIndicatorStyles = (base, state) => ({
        ...base,
        cursor: "pointer",
        color: state.isFocused ? "blue" : "black",
    });
    const globalValue = useContext(GlobalValue);
    const { Id } = useParams();

    var initialValue = {
        id: 0,
        fullname:"",
        username: "",
        email: "",
        password:"",
        usertypeid: 0,
        dob: "",
        doj: "",
        companyid: 0,
        unitid: 0,
        departmentid: 0,
        sectionid: 0,
        subsectionid: 0,
        floorid: 0,
        lineid: 0,
        designationid:0,
        employeeid: "",
        phoneno: "",
        companypermit:"",
        storepermit:""
    } 
     const [editdata, seteditdata] = useState(initialValue);
    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 

        loadUserTypeOptions();
        loadUnitOptions();
        loadDepartmentOptions();
        loadSectionOptions();
        loadSubSectionOptions();
        loadFloorOptions();
        loadLineOptions();
        loadDesignationOptions();
        GetByID();

      $(document).scrollLeft(left);
      $(document).scrollTop(top);
    }, []);
    //console.log(globalValue);
    const history = useHistory();

    const schema = Yup.object().shape({
        id: Yup.string(),
        fullname: Yup.string().required('Full Name is required'),
        username: Yup.string().required('User Name is required'),
        employeeid: Yup.string(),
        email: Yup.string(),
        usertypeid: Yup.string().required('Please Select'),
        password:Yup.string(),
        dob: Yup.string().required('Please Select dob'),
        doj: Yup.string().required('Please Select doj'),
        // companyid: Yup.string(),
        // unitid: Yup.string(),
        // departmentid: Yup.object(),
        // sectionid: Yup.object(),
        // subsectionid: Yup.object(),
        // floorid: Yup.string(),
        // lineid: Yup.string(),
        // designationid: Yup.string(),
        // employeeid: Yup.string(),
        // phoneno: Yup.string(),
        // companypermit:Yup.string(),
        // storepermit:Yup.string()
    });
    const backToList = () => {
        history.goBack();
        reset();

    }


    ///-----Dropdown Load
    const [userTypeOption, setUserTypeOption] = useState([]);
    const [selectedUserType, setSelectedUserType] = useState({ label: "", value: 0 });
    
    const [unitOption, setUnitOption] = useState([]);
    const [selectedUnit, setSelectedUnit] = useState({ label: "", value: 0 });

    const [departmentOption, setDepartmentOption] = useState([]);
    const [selectedDepartment, setSelectedDepartment] = useState({ label: "", value: 0 });

    const [sectionOption, setSectionOption] = useState([]);
    const [selectedSection, setSelectedSection] = useState({ label: "", value: 0 });

    const [subSectionOption, setSubSectionOption] = useState([]);
    const [selectedSubSection, setSelectedSubSection] = useState({ label: "", value: 0 });

    const [floorOption, setFloorOption] = useState([]);
    const [selectedFloor, setSelectedFloor] = useState({ label: "", value: 0 });

    const [lineOption, setLineOption] = useState([]);
    const [selectedLine, setSelectedLine] = useState({ label: "", value: 0 });

    const [designationOption, setDesignationOption] = useState([]);
    const [selectedDesignation, setSelectedDesignation] = useState({ label: "", value: 0 });


    const [companyOption, setCompanyOption] = useState([]);
    const [selectedCompany, setSelectedCompany] = useState([]);
    const [selectedCompanyValue, setSelectedCompanyValue] = useState({ label: "", value: 0 });
    const [bulkCompany, setBulkCompany] = useState("0");

    const [storeOption, setStoreOption] = useState([]);
    const [selectedStore, setSelectedStore] = useState([]);
    const [bulkStore, setBulkStore] = useState("0");




        const loadStoreOptions = (x) => {
             instance
              .post(`common/getfsmcommonselectbyhierarchy/store/-1/0/0/`)
              .then((res) => {
                setStoreOption(res.data.res);
                setSelectedStore(StringToBulkDataFn(x,res.data.res));  
              });
          };
 
          const loadUserTypeOptions = () => {
            instance
             .post(`common/getdropdowncalltype/user_type`)
             .then((res) => {
              // console.log(res.data.res)
               setUserTypeOption(res.data.res);
               setSelectedUserType({ label: "", value: 0 });
             });
         };

          const loadCompanyOptions = (x) => {
            //setBulkCompany(x);
            instance
             .post(`common/getdropdowncalltype/company`)
             .then((res) => {
                 setCompanyOption(res.data.res);
                //  var strDVm=[];
                //  if(x!='')
                //     $.each(x.split(','),function(index, tah){
                //         strDVm.push(res.data.res.filter(f=>f.value==tah)[0]);
                //     });
                    
                // debugger
                    setSelectedCompany(StringToBulkDataFn(x,res.data.res));                        
             });
         };

         const loadUnitOptions = () => {
              instance
               .post(`common/getdropdowncalltype/unit`)
               .then((res) => {
                   setUnitOption(res.data.res);
               });
           };
           const loadDepartmentOptions = () => {
                instance
                 .post(`common/getdropdowncalltype/department`)
                 .then((res) => {
                     setDepartmentOption(res.data.res);
                 });
             };
             const loadSectionOptions = () => {
                  instance
                   .post(`common/getdropdowncalltype/section`)
                   .then((res) => {
                       setSectionOption(res.data.res);
                   });
               };
               const loadSubSectionOptions = () => {
                    instance
                     .post(`common/getdropdowncalltype/sub_section`)
                     .then((res) => {
                         setSubSectionOption(res.data.res);
                     });
                 };
               const loadFloorOptions = () => {
                    instance
                     .post(`common/getdropdowncalltype/floor`)
                     .then((res) => {
                         setFloorOption(res.data.res);
                     });
                 };
                 const loadLineOptions = () => {
                      instance
                       .post(`common/getdropdowncalltype/line`)
                       .then((res) => {
                           setLineOption(res.data.res);
                       });
                   };
                   const loadDesignationOptions = () => {
                        instance
                         .post(`common/getdropdowncalltype/designation`)
                         .then((res) => {
                             setDesignationOption(res.data.res);
                         });
                     };

    ///-----Dropdown
    
   
    const onInputChange = e => {
        seteditdata({ ...editdata, [e.target.name]: e.target.value });
    };
    const GetByID = async () => {
        const headers = {
            'Content-Type': 'application/json'
        };

        const result = await instance.post(`UserInfos/GetByID/${Id}`, { headers });

        seteditdata(result.data.res);
        setSelectedUserType({value:result.data.res.usertypeid,label:result.data.res.typename});
        setSelectedDesignation({value:result.data.res.designationid,label:result.data.res.dsignationname});
        setSelectedCompanyValue({value:result.data.res.companyid,label:result.data.res.companyname});
        setSelectedUnit({value:result.data.res.unitid,label:result.data.res.unitname});
        setSelectedDepartment({value:result.data.res.departmentid,label:result.data.res.departmentname});
        setSelectedSection({value:result.data.res.sectionid,label:result.data.res.sectionname});
        setSelectedSubSection({value:result.data.res.subsectionid,label:result.data.res.subsectionname});
        setSelectedFloor({value:result.data.res.floorid,label:result.data.res.floorname});
        setSelectedLine({value:result.data.res.lineid,label:result.data.res.linename});
        setBulkCompany(result.data.res.companypermit);
        setBulkStore(result.data.res.storepermit);
        
        loadCompanyOptions(result.data.res.companypermit);
        loadStoreOptions(result.data.res.storepermit);
        
    };

    const { register, handleSubmit, errors, control, reset } = useForm({
        mode: 'onTouched',
        resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false })
    });

    const onSubmit = async (data) => {
       // console.log(data)
       // debugger;
        data.usertypeid=selectedUserType.value;
        data.designationid=selectedDesignation.value;
        data.companyid=selectedCompanyValue.value;
        data.unitid=selectedUnit.value;
        data.departmentid=selectedDepartment.value;
        data.sectionid=selectedSection.value;
        data.subsectionid=selectedSubSection.value;
        data.floorid=selectedFloor.value;
        data.lineid=selectedLine.value;
        data.companypermit=bulkCompany;
        data.storepermit=bulkStore; 
        data.active=1;    
        
        var fdata = { ...data, ...globalValue }
        //console.log(fdata);
        //debugger
        await instance.post('UserInfos/CreateUpdate', JSON.stringify(fdata))
            .then(res => (res.data.res == "Duplicate found" ? toast.success(res.data.res) : toast.success("Saved")),reset())
            .catch(error => console.log(error))
    }
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem" };

    return (
        <div>
            <ToastLoad />
            <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">

                <div className="row ">
                    <input type="hidden" name="id" defaultValue={editdata.id} ref={register} />
                    <div className="col-md-5">
                        <div className="form-horizontal">

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required"  >Full Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="fullname" defaultValue={editdata.fullname} placeholder="Enter Full Name" ref={register} />
                                    {errors.fullname && <span style={{ color: "hotpink" }}>{errors.fullname.message}</span>}

                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required"  >User Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="username" defaultValue={editdata.username} placeholder="Enter Username" ref={register} />
                                    {errors.username && <span style={{ color: "hotpink" }}>{errors.username.message}</span>}
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Employee ID:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="employeeid" defaultValue={editdata.employeeid} placeholder="Enter Employee ID" ref={register} />
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Password:</label>
                                <div className="col-md-8 ">
                                    <input type="password" style={inputStyle} name="password" defaultValue={editdata.password} placeholder="Enter Password" ref={register} />
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Email:</label>
                                <div className="col-md-8 ">
                                    <input type="email" style={inputStyle} name="email" defaultValue={editdata.email} placeholder="Enter Email" ref={register} />
                                </div>

                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required" >User Type:</label>
                                <div className="col-md-8 ">
                                    <Controller
                                    control={control}
                                    name="usertypeid"
                                    defaultValue={editdata.usertypeid}
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={userTypeOption ? userTypeOption : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedUserType({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedUserType.label ? selectedUserType.label : "", value: selectedUserType.value ? selectedUserType.value : ""}}
                                        />
                                    )}
                                    />
                                    {errors.usertypeid && <span style={{ color: "hotpink" }}>{errors.usertypeid.message}</span>}

                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required" >Date of Join:</label>
                                <div className="col-md-8 ">
                                    <input type="date" style={inputStyle} name="doj" value={moment(editdata.doj).format('yyyy-MM-DD')} 
                                    ref={register} onChange={e => onInputChange(e)}/>
                                    {errors.doj && <span style={{ color: "hotpink" }}>{errors.doj.message}</span>}
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required" >Date of Birth:</label>
                                <div className="col-md-8 " >
                                    <input type="date" style={inputStyle} name="dob" value={moment(editdata.dob).format('yyyy-MM-DD')}
                                     ref={register} onChange={e => onInputChange(e)} />
                                    {errors.dob && <span style={{ color: "hotpink" }}>{errors.dob.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Designation:</label>
                                <div className="col-md-8 ">
                                    <Controller
                                    control={control}
                                    name="designationid"
                                    defaultValue={editdata.designationid}
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={designationOption ? designationOption : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedDesignation({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedDesignation.label ? selectedDesignation.label : "", value: selectedDesignation.value ? selectedDesignation.value : ""}}
                                        />
                                    )}
                                    />

                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Company:</label>
                                <div className="col-md-8 ">
                                    <Controller
                                    control={control}
                                    name="companyid"
                                    defaultValue={editdata.companyid}
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={companyOption ? companyOption : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedCompanyValue({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedCompanyValue.label ? selectedCompanyValue.label : "", value: selectedCompanyValue.value ? selectedCompanyValue.value : ""}}
                                        />
                                    )}
                                    />

                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Unit:</label>
                                <div className="col-md-8 ">
                                    <Controller
                                    control={control}
                                    name="unitid"
                                    defaultValue={editdata.unitid}
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={unitOption ? unitOption : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedUnit({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedUnit.label ? selectedUnit.label : "", value: selectedUnit.value ? selectedUnit.value : ""}}
                                        />
                                    )}
                                    />

                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Department:</label>
                                <div className="col-md-8 ">
                                    <Controller
                                    control={control}
                                    name="departmentid"
                                    defaultValue={editdata.departmentid}
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={departmentOption ? departmentOption : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedDepartment({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedDepartment.label ? selectedDepartment.label : "", value: selectedDepartment.value ? selectedDepartment.value : ""}}
                                        />
                                    )}
                                    />

                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Section:</label>
                                <div className="col-md-8 ">
                                    <Controller
                                    control={control}
                                    name="sectionid"
                                    defaultValue={editdata.sectionid}
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={sectionOption ? sectionOption : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedSection({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedSection.label ? selectedSection.label : "", value: selectedSection.value ? selectedSection.value : ""}}
                                        />
                                    )}
                                    />

                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Sub Section:</label>
                                <div className="col-md-8 ">
                                    <Controller
                                    control={control}
                                    name="subsectionid"
                                    defaultValue={editdata.subsectionid}
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={subSectionOption ? subSectionOption : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedSubSection({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedSubSection.label ? selectedSubSection.label : "", value: selectedSubSection.value ? selectedSubSection.value : ""}}
                                        />
                                    )}
                                    />

                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Floor:</label>
                                <div className="col-md-8 ">
                                    <Controller
                                    control={control}
                                    name="floorid"
                                    defaultValue={editdata.floorid}
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={floorOption ? floorOption : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedFloor({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedFloor.label ? selectedFloor.label : "", value: selectedFloor.value ? selectedFloor.value : ""}}
                                        />
                                    )}
                                    />

                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Line:</label>
                                <div className="col-md-8 ">
                                    <Controller
                                    control={control}
                                    name="lineid"
                                    defaultValue={editdata.lineid}
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={lineOption ? lineOption : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedLine({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedLine.label ? selectedLine.label : "", value: selectedLine.value ? selectedLine.value : ""}}
                                        />
                                    )}
                                    />

                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="col-md-5">

                        <div className="form-group col-md-12">
                            <div className="form-horizontal">
                                <div className="row form-group">
                                    <label className="col-md-4  control-label">
                                        Select Company :
                                    </label>
                                    <div className="col-md-8 ">
                                        <Controller control={control}
                                                    name="companypermit"
                                                    render={() =>
                                            (
                                            <Select isMulti
                                                    isClearable
                                                    className="basic-multi-select"
                                                    classNamePrefix="select"
                                                    options={companyOption ? companyOption : []}
                                                    value={selectedCompany}
                                                    components={animatedComponents}
                                                    styles={{
                                                                clearIndicator: ClearIndicatorStyles,
                                                                menu: (provided) => ({
                                                                                ...provided,
                                                                                zIndex: 99999,
                                                                            }),
                                                            }}
                                                    onChange={(e) => {
                                                                        if (e) 
                                                                        {
                                                                            setSelectedCompany(e);
                                                                            setBulkCompany(BulkDataToStringFn(e,"value"));
                                                                        } 
                                                                        else 
                                                                        {
                                                                            setSelectedCompany([]);
                                                                            setBulkCompany("0");
                                                                        }
                                                                }}
                                                />

                                                )}
                                                ref={register}
                                                />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="form-group col-md-12">
                            <div className="form-horizontal">
                                <div className="row form-group">
                                    <label className="col-md-4  control-label">
                                        Select Store :
                                    </label>
                                    <div className="col-md-8 ">
                                        <Controller control={control}
                                                    name="storepermit"
                                                    render={() =>
                                            (
                                            <Select isMulti
                                                    isClearable
                                                    className="basic-multi-select"
                                                    classNamePrefix="select"
                                                    options={storeOption ? storeOption : []}
                                                    value={selectedStore}
                                                    components={animatedComponents}
                                                    styles={{
                                                                clearIndicator: ClearIndicatorStyles,
                                                                menu: (provided) => ({
                                                                                ...provided,
                                                                                zIndex: 99999,
                                                                            }),
                                                            }}
                                                    onChange={(e) => {
                                                                        if (e) 
                                                                        {
                                                                            setSelectedStore(e);
                                                                            setBulkStore(BulkDataToStringFn(e,"value"));
                                                                        } 
                                                                        else 
                                                                        {
                                                                            setSelectedStore([]);
                                                                            setBulkStore("0");
                                                                        }
                                                                }}
                                                />

                                                )}
                                                ref={register}
                                                />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>




                </div>

                <div className="row form-group">

                        <div className="col-lg-10 offset-sm-8">
                                <ul className="list-inline m-2">
                                    <li className="list-inline-item">
                                        <button type="submit" className="btn btn-primary" data-toggle="tooltip" data-placement="top" title="Save"><i className="fa fa-edit"></i> Update</button>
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

export default CreateUser;
