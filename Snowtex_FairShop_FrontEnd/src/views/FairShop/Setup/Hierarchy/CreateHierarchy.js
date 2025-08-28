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

function CreateHierarchy() {
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const globalValue = useContext(GlobalValue);

    useEffect(() => { 
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 

            loadHierarchyGroupOptions();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
     }, []);

    const history = useHistory();
    const [hierarchyGroupData,setHierarchyGroupData]=useState([]);
    const [selectedHierarchyGroup, setSelectedHierarchyGroup] = useState({ value: 0, label: ""});
    
    const loadHierarchyGroupOptions = () => {
        //debugger
         instance
          .post(`common/getdropdownfsmhierarchygroup`)
          .then((res) => {
            debugger;
            setHierarchyGroupData(res.data.res);
           // console.log(res.data.res);
          });
      };

    const schema = Yup.object().shape({
        id: Yup.string(),
        powername: Yup.string().required('Hierarchy Name is required'),
        serialno:Yup.string().required('Hierarchy Power is required'),
        hierarchyid:Yup.string().required('Group Type is required')
    });
    function resetForm(e) {
       // e.preventDefault();
       setSelectedHierarchyGroup({value: 0, label: ""});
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
        data.hierarchyid=selectedHierarchyGroup.value;
        var fdata = { ...data, ...globalValue };

        await instance.post('fsm_hierarchy/createupdate', JSON.stringify(fdata))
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
                                <label className="col-md-3  control-label required">Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="powername" placeholder="Enter Hierarchy Name" ref={register} />
                                    {errors.powername && <span style={{ color: "hotpink" }}>{errors.powername.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required">Power Number:</label>
                                <div className="col-md-8 ">
                                    <input type="number" style={inputStyle} name="serialno" placeholder="Enter Power Number" ref={register} />
                                    {errors.serialno && <span style={{ color: "hotpink" }}>{errors.serialno.message}</span>}
                                </div>
                            </div>
              
                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Group Type:</label>
                                <div className="col-md-8">
                                <Controller
                                    control={control}
                                    name="hierarchyid"
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={hierarchyGroupData ? hierarchyGroupData : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedHierarchyGroup({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedHierarchyGroup.label ? selectedHierarchyGroup.label : "", value: selectedHierarchyGroup.value ? selectedHierarchyGroup.value : ""}}
                                        />
                                    )}
                                    rules={{ required: "Please Select" }}
                                    />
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

export default CreateHierarchy
