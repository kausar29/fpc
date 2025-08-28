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

function CreateStoreWiseItem() {
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const globalValue = useContext(GlobalValue);

    useEffect(() => { 
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 

            loadMesurementUnitOptions();
            loadStoreOptions();
            loadItemOptions();
            loadLocationMappingOptions();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
     }, []);

    const history = useHistory();
    const [mesurementUnitData,setMesurementUnitData]=useState([]);
    const [selectedMesurementUnit, setSelectedMesurementUnit] = useState({ value: 0, label: ""});
    
    const [storeData,setStoreData]=useState([]);
    const [selectedStore, setSelectedStore] = useState({ value: 0, label: ""});

    const [itemData,setItemData]=useState([]);
    const [selectedItem, setSelectedItem] = useState({ value: 0, label: ""});

    const [LocationMappingData,setLocationMappingData]=useState([]);
    const [selectedLocationmapping, setSelectedlocationmapping] = useState({ value: 0, label: ""});
    
    
    
    

      const loadMesurementUnitOptions = () => {
          //debugger
           instance
            .post(`common/getdropdownfsmmesurementunit`)
            .then((res) => {
              setMesurementUnitData(res.data.res);
             // console.log(res.data.res);
            });
        };
        const loadStoreOptions = () => {
            //debugger
             instance
              .post(`common/getfsmcommonselectbyhierarchy/Store/-1/0/0/`)
              .then((res) => {
                setStoreData(res.data.res);
               // console.log(res.data.res);
              });
          };

          const loadItemOptions = () => {
            //debugger
             instance
              .post(`common/getfsmcommonselectbyhierarchy/Item/-1/0/0`)
              .then((res) => {
                setItemData(res.data.res);
               // console.log(res.data.res);
              });
          };
          const loadLocationMappingOptions = () => {
            //debugger
             instance
              .post(`common/getfsmcommonselectbyhierarchy/Location Mapping/-1/0/0//`)
              .then((res) => {
                setLocationMappingData(res.data.res);
               // console.log(res.data.res);
              });
          };

    const schema = Yup.object().shape({
        id: Yup.string(),
        serialno: 0,
        itemid:Yup.string().required('Item Name is required'),
        storeid:Yup.string().required('Store Name is required'),
        mesurementunitid:Yup.string(),
        locationmappingid:Yup.string().required('Location Mapping is required'),
    });
    function resetForm(e) {
       // e.preventDefault();
       setSelectedMesurementUnit({value: 0, label: ""});
       setSelectedStore({value: 0, label: ""});
       setSelectedItem({value: 0, label: ""});
       setSelectedlocationmapping({value: 0, label: ""});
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
        data.mesurementunitid=selectedMesurementUnit.value;
        data.itemid=selectedItem.value;
        data.storeid=selectedStore.value;
        data.locationmappingid=selectedLocationmapping.value;
        var fdata = { ...data, ...globalValue };

        await instance.post('fsm_storewiseitem/createupdate', JSON.stringify(fdata))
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
                                <label className="col-md-3  control-label required">Item:</label>
                                <div className="col-md-8">
                                <Controller
                                    control={control}
                                    name="itemid"
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={itemData ? itemData : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedItem({ label: val.label, value: val.value}),setSelectedMesurementUnit({ label: val.valueString, value: val.itemId})); }}
                                        value={{ label: selectedItem.label ? selectedItem.label : "", value: selectedItem.value ? selectedItem.value : ""}}
                                        />
                                    )}
                                    rules={{ required: "Please Select" }}
                                    />
                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required">Store:</label>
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
                                <label className="col-md-3  control-label required">Location Mapping:</label>
                                <div className="col-md-8">
                                <Controller
                                    control={control}
                                    name="locationmappingid"
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={LocationMappingData ? LocationMappingData : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedlocationmapping({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedLocationmapping.label ? selectedLocationmapping.label : "", value: selectedLocationmapping.value ? selectedLocationmapping.value : ""}}
                                        />
                                    )}
                                    rules={{ required: "Please Select" }}
                                    />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required">Mesurement Unit:</label>
                                <div className="col-md-8">
                                <Controller
                                    control={control}
                                    name="mesurementunitid"
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={mesurementUnitData ? mesurementUnitData : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedMesurementUnit({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedMesurementUnit.label ? selectedMesurementUnit.label : "", value: selectedMesurementUnit.value ? selectedMesurementUnit.value : ""}}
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

export default CreateStoreWiseItem
