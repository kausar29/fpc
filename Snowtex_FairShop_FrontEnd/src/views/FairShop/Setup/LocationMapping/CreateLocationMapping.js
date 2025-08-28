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

function CreateItem() {
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const globalValue = useContext(GlobalValue);

    useEffect(() => { 
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 
         
            loadParentOptions();
            loadStoreOptions();
            //loadHierarchyOptions();

      $(document).scrollLeft(left);
      $(document).scrollTop(top);
     }, []);

    const history = useHistory();
    const [parentData,setParentData]=useState([]);
    const [selectedParent, setSelectedParent] = useState({ value: 0, label: ""});
    
    const [storeData,setStoreData]=useState([]);
    const [selectedStore, setSelectedStore] = useState({ value: 0, label: ""});
    
    // const [hierarchyData,setHierarchyData]=useState([]);
    // const [selectedHierarchy, setSelectedHierarchy] = useState({ value: 0, label: ""});
    
    
    const loadParentOptions = () => {
        //debugger
         instance.post(`common/getdropdownfsmlocationmapping`)
          .then((res) => {
            setParentData(res.data.res);
           // console.log(res.data.res);
          });
      };

      const loadStoreOptions = () => {
          //debugger
           instance
            .post(`common/getdropdownfsmstore`) 
            .then((res) => {
              setStoreData(res.data.res);
             // console.log(res.data.res);
            });
        };
        // const loadHierarchyOptions = () => {
        //     //debugger
        //      instance
        //       .post(`common/getdropdownfsmgroupwisehierarchy/location mapping`)
        //       .then((res) => {
        //         setHierarchyData(res.data.res);
        //        // console.log(res.data.res);
        //       });
        //   };

    const schema = Yup.object().shape({
        id: Yup.string(),
        name: Yup.string().required('Item Name is required'),
        bnname:Yup.string(),
        parentid:Yup.string(),
        serialno:Yup.string(),
        storeid:Yup.string().required('Store is required'),
        //hierarchyid:Yup.string().required('Hierarchy is required')
    });
    
    function resetForm(e) {
       // e.preventDefault();
       setSelectedParent({value: 0, label: ""});
       setSelectedStore({value: 0, label: ""});
      // setSelectedHierarchy({value: 0, label: ""});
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
        console.log(data);
        debugger;
        data.id = 0;
        data.active = 1;
        data.ssogno=0;
        data.storeid=selectedStore.value;
        //data.hierarchyid=selectedHierarchy.value;
        data.parentid=selectedParent.value;
        var fdata = { ...data, ...globalValue };

        await instance.post('fsm_locationmapping/createupdate', JSON.stringify(fdata))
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
                                <label className="col-md-3  control-label required">Name :</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="name" placeholder="Enter Location Name" ref={register} />
                                    {errors.name && <span style={{ color: "hotpink" }}>{errors.name.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Bangla Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="bnname" placeholder="Enter Location Bangla Name" ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required">Store :</label>
                                <div className="col-md-8">
                                <Controller
                                    control={control}
                                    name="storeid"
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={storeData ? storeData : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedStore({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedStore.label ? selectedStore.label : "", value: selectedStore.value ? selectedStore.value : ""}}
                                        />
                                    )}
                                    rules={{ required: "Please Select" }}
                                    />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Serial No:</label>
                                <div className="col-md-8 ">
                                    <input type="number" style={inputStyle} name="serialno" min="0" step="1" defaultValue={ 0} ref={register} />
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
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedParent({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedParent.label ? selectedParent.label : "", value: selectedParent.value ? selectedParent.value : ""}}
                                        />
                                    )}
                                    />
                                </div>
                            </div>
                            
                            {/* <div className="row form-group" >
                                <label className="col-md-3  control-label">Hierarchy:</label>
                                <div className="col-md-8">
                                <Controller
                                    control={control}
                                    name="hierarchyid"
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={hierarchyData ? hierarchyData : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedHierarchy({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedHierarchy.label ? selectedHierarchy.label : "", value: selectedHierarchy.value ? selectedHierarchy.value : ""}}
                                        />
                                    )}
                                    rules={{ required: "Please Select" }}
                                    />
                                </div>
                            </div> */}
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

export default CreateItem
