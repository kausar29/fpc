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

function EditHierarchy() {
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
        powername: '',
        hierarchyid:0,
        serialno:0
    }
    const [editdata, seteditdata] = useState(initialValue);
    const [hierarchyGroupData,setHierarchyGroupData]=useState([]);
    const [selectedHierarchyGroup, setSelectedHierarchyGroup] = useState({ value: 0, label: ""});
    

    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop();

            GetByID();
            loadHierarchyGroupOptions();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, []);

    const GetByID = async () => {
        const result = await instance.post(`fsm_hierarchy/getbyid/${Id}`);
        seteditdata(result.data.res);
        setSelectedHierarchyGroup({value:result.data.res.hierarchyid,label:result.data.res.code});
    };
    
    const loadHierarchyGroupOptions = () => {
        //debugger
         instance
          .post(`common/getdropdownfsmhierarchygroup`)
          .then((res) => {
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
    
  const { register,control, handleSubmit, errors, reset } = useForm({ resolver: yupResolver(schema)});

    const onSubmit = async (data) => {
        
        data.active = 1;
        data.ssogno=0;
        data.hierarchyid=selectedHierarchyGroup.value;
        var fdata = { ...data, ...globalValue };
        //console.log(fdata);
        await instance.post('fsm_hierarchy/createupdate', JSON.stringify(fdata))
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
                                        <label className="col-md-3  control-label required"  >Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="powername" defaultValue={editdata.powername} placeholder="Enter Hierarchy Name" ref={register} />
                                            {errors.powername && <span style={{ color: "hotpink" }}>{errors.powername.message}</span>}
                                        </div>
                                    </div>
                                    
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required">Power Number:</label>
                                        <div className="col-md-8 ">
                                            <input type="number" style={inputStyle} name="serialno" defaultValue={editdata.serialno}  placeholder="Enter Power Number" ref={register} />
                                            {errors.serialno && <span style={{ color: "hotpink" }}>{errors.serialno.message}</span>}
                                        </div>
                                    </div>
                    
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Group Type:</label>
                                        <div className="col-md-8">
                                        <Controller
                                            control={control}
                                            name="hierarchyid"
                                            defaultValue={editdata.hierarchyid}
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

export default EditHierarchy
