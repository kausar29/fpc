import React, { useContext, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from "moment";
import instance from '../../../axios/axiosHeader';
import 'moment';
import { useHistory } from 'react-router';
import { toast } from 'react-toastify';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import Select from "react-select";
import makeAnimated from "react-select/animated";
import {BulkDataToStringFn} from "src/CommonFunction";
import $ from "jquery";


function CreateUser() {  
    const animatedComponents = makeAnimated();
    const ClearIndicatorStyles = (base, state) => ({
        ...base,
        cursor: "pointer",
        color: state.isFocused ? "blue" : "black",
    });
    const globalValue = useContext(GlobalValue);
    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 

        loadStoreOptions();
        loadUserTypeOptions();
        loadCompanyOptions();
        loadUnitOptions();
        loadDepartmentOptions();
        loadSectionOptions();
        loadSubSectionOptions();
        loadFloorOptions();
        loadLineOptions();
        loadDesignationOptions();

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
        password: Yup.string().required('Password is required').min(4, 'Password must be at least 4 characters'),
        usertypeid: Yup.string().required('Please Select'),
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
    function resetForm(e) {
        e.preventDefault();
        reset();
        setSelectedUserType({ label: "", value: 0 });
        setSelectedCompanyValue({ label: "", value: 0 });
        setSelectedUnit({ label: "", value: 0 });
        setSelectedDepartment({ label: "", value: 0 });
        setSelectedSection({ label: "", value: 0 });
        setSelectedSubSection({ label: "", value: 0 });
        setSelectedFloor({ label: "", value: 0 });
        setSelectedLine({ label: "", value: 0 });
        setSelectedDesignation({ label: "", value: 0 });
        setSelectedCompany([]);
        setBulkCompany("0");
        setSelectedStore([]);
        setBulkStore("0");
    }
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




        const loadStoreOptions = () => {
             instance
              .post(`common/getfsmcommonselectbyhierarchy/store/-1/0/0/`)
              .then((res) => {
                setStoreOption(res.data.res);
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

          const loadCompanyOptions = () => {
            instance
             .post(`common/getdropdowncalltype/company`)
             .then((res) => {
                 setCompanyOption(res.data.res);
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
        debugger
        await instance.post('UserInfos/CreateUpdate', JSON.stringify(fdata))
            .then(res => 
                (res.data.res == "Duplicate found" ? toast.success(res.data.res) : toast.success("Saved")),reset()
            )
            .catch(error => console.log(error))
    }
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem" };

/*
    const firstRow = [

        {
            label: "Unit",
            type: "text",
            name: "unit",
            placeholder: "Enter Unit"
        },
        {
            label: "Department",
            type: "text",
            name: "department",
            placeholder: "Enter Department"
        },
        {
            label: "Section",
            type: "text",
            name: "section",
            placeholder: "Enter Section"
        },
        {
            label: "Sub-Section",
            type: "text",
            name: "subsection",
            placeholder: "Enter Sub Section"
        },
        {
            label: "Designation",
            type: "text",
            name: "designation",
            placeholder: "Enter Designation"
        },
        {
            label: "Employee ID",
            type: "text",
            name: "employeeid",
            placeholder: "Enter Employee ID"
        },
        {
            label: "Phone No",
            type: "text",
            name: "phoneno",
            placeholder: "Enter Phone No"
        }


    ];*/

    return (
        <div>
            <ToastLoad />
            <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">

                <div className="row ">

                    <div className="col-md-5">
                        <div className="form-horizontal">

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required"  >Full Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="fullname" placeholder="Enter Full Name" ref={register} />
                                    {errors.fullname && <span style={{ color: "hotpink" }}>{errors.fullname.message}</span>}

                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required"  >User Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="username" placeholder="Enter Username" ref={register} />
                                    {errors.username && <span style={{ color: "hotpink" }}>{errors.username.message}</span>}
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Employee ID:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="employeeid" placeholder="Enter Employee ID" ref={register} />
                                    {/* {errors.employeeid && <span style={{ color: "hotpink" }}>{errors.employeeid.message}</span>} */}
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required"  >Password:</label>
                                <div className="col-md-8 ">
                                    <input type="password" style={inputStyle} name="password" placeholder="Enter Password" ref={register} />
                                    {errors.password && <span style={{ color: "hotpink" }}>{errors.password.message}</span>}
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Email:</label>
                                <div className="col-md-8 ">
                                    <input type="email" style={inputStyle} name="email" placeholder="Enter Email" ref={register} />
                                    {/* {errors.email && <span style={{ color: "hotpink" }}>{errors.email.message}</span>} */}
                                </div>

                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required"  >User Type:</label>
                                <div className="col-md-8 ">
                                    <Controller
                                    control={control}
                                    name="usertypeid"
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
                                    <input type="date" style={inputStyle} name="doj" ref={register} />
                                    {errors.doj && <span style={{ color: "hotpink" }}>{errors.doj.message}</span>}
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required" >Date of Birth:</label>
                                <div className="col-md-8 " >
                                    <input type="date" style={inputStyle} name="dob" ref={register} />
                                    {errors.dob && <span style={{ color: "hotpink" }}>{errors.dob.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Designation:</label>
                                <div className="col-md-8 ">
                                    <Controller
                                    control={control}
                                    name="designationid"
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

                        {/* <div className="form-horizontal">

                            {
                                firstRow.map((c, ix) =>
                                    <div className="row form-group" key={ix}>
                                        <label className="col-md-3  control-label"  >{c.label}:</label>
                                        <div className="col-md-8 ">
                                            <input type={c.type} style={inputStyle} name={c.name} placeholder={c.placeholder} ref={register} />
                                        </div>
                                    </div>

                                )
                            }



                        </div> */}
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
                        <ul className="list-inline m-0">
                            <li className="list-inline-item">
                                <button type="submit" className="btn btn-primary" data-toggle="tooltip" data-placement="top" title="Save"><i className="fa fa-plus"></i> Save</button>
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

export default CreateUser;
