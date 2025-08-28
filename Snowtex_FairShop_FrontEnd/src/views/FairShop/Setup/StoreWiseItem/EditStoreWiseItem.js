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

function EditStoreWiseItem() {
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
        serialno: 0,
        itemid:0,
        storeid:0,
        mesurementunitid:0,
        locationmappingid:0,
    }
    const [editdata, seteditdata] = useState(initialValue);
    const [mesurementUnitData,setMesurementUnitData]=useState([]);
    const [selectedMesurementUnit, setSelectedMesurementUnit] = useState({ value: 0, label: ""});
    
    const [storeData,setStoreData]=useState([]);
    const [selectedStore, setSelectedStore] = useState({ value: 0, label: ""});

    const [itemData,setItemData]=useState([]);
    const [selectedItem, setSelectedItem] = useState({ value: 0, label: ""});

    const [LocationMappingData,setLocationMappingData]=useState([]);
    const [selectedlocationmapping, setSelectedlocationmapping] = useState({ value: 0, label: ""});

    
    

    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 
        
            GetByID();
            loadMesurementUnitOptions(); 
            loadStoreOptions(); 
            loadItemOptions();
            loadLocationMappingOptions();
            
      $(document).scrollLeft(left);
      $(document).scrollTop(top);
    }, []);

    const GetByID = async () => {
        const result = await instance.post(`fsm_storewiseitem/getbyid/${Id}`);
        seteditdata(result.data.res);
        setSelectedMesurementUnit({value:result.data.res.mesurementunitid,label:result.data.res.mesurementunitname});
        setSelectedStore({value:result.data.res.storeid,label:result.data.res.storename});
        setSelectedItem({value:result.data.res.itemid,label:result.data.res.itemname});
        setSelectedlocationmapping({value:result.data.res.locationmappingid,label:result.data.res.name});
        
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
      const loadStoreOptions = () => {
        //debugger
         instance
          .post(`common/getfsmcommonselectbyhierarchy/Store/-1/0/0`)
          .then((res) => {
            setStoreData(res.data.res);
           // console.log(res.data.res);
          });
      };

      const loadMesurementUnitOptions = () => {
          //debugger
           instance
            .post(`common/getdropdownfsmmesurementunit`)
            .then((res) => {
              setMesurementUnitData(res.data.res);
             // console.log(res.data.res);
            });
        };
        const loadLocationMappingOptions = () => {
            //debugger
             instance
              .post(`common/getfsmcommonselectbyhierarchy/Location Mapping/-1/0/0/`)
              .then((res) => {
                setLocationMappingData(res.data.res);
               // console.log(res.data.res);
              });
          };
       

          const schema = Yup.object().shape({
            id: Yup.string(),
            serialno: 0,
            itemid:Yup.string(),
            storeid:Yup.string(),
            mesurementunitid:Yup.string(),
            locationmappingid:Yup.string(),
        });
    
    const { register,control, handleSubmit, errors, reset } = useForm({  resolver: yupResolver(schema) });

    const onSubmit = async (data) => {
        
        data.active = 1;
        data.ssogno=0;
        data.mesurementunitid=selectedMesurementUnit.value;
        data.itemid=selectedItem.value;
        data.storeid=selectedStore.value;
        data.locationmappingid=selectedlocationmapping.value;

        var fdata = { ...data, ...globalValue };
        //console.log(fdata);
        await instance.post('fsm_storewiseitem/createupdate', JSON.stringify(fdata))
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
                                <label className="col-md-3  control-label required">Item:</label>
                                <div className="col-md-8">
                                <Controller
                                    control={control}
                                    name="itemid"
                                    defaultValue={editdata.itemid}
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
                                    defaultValue={editdata.storeid}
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
                                    defaultValue={editdata.locationmappingid}
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={LocationMappingData ? LocationMappingData : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedlocationmapping({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedlocationmapping.label ? selectedlocationmapping.label : "", value: selectedlocationmapping.value ? selectedlocationmapping.value : ""}}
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
                                    defaultValue={editdata.mesurementunitid}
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
                                    <input type="number" style={inputStyle} name="serialno" min="0" step="1" defaultValue={ editdata.serialno} ref={register} />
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

export default EditStoreWiseItem
