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

function CreateSalesRate() {
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const globalValue = useContext(GlobalValue);

    useEffect(() => {  
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop();        
        
            getDate();
            loadStoreOptions();
            loadItemOptions();
            loadLocationMappingOptions();
            loadDiscountTypeOptions();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
     }, []);

    const history = useHistory();
    const [storeData,setStoreData]=useState([]);
    const [selectedStore, setSelectedStore] = useState({ value: 0, label: ""});

    const [itemData,setItemData]=useState([]);
    const [selectedItem, setSelectedItem] = useState({ value: 0, label: ""});

    const [LocationMappingData,setLocationMappingData]=useState([]);
    const [selectedLocationmapping, setSelectedlocationmapping] = useState({ value: 0, label: ""});

    const [discountTypeData, setDiscountTypeData] = useState([]);
    const [selectedDiscountType, setSelectedDiscountType] = useState({ value: 0, label: "Fixed" });
 
    const [effectiveDate, setEffectiveDate] = useState(null);
   // const [effectiveTime, setEffectiveTime] = useState(null);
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
        setEffectiveDate(today);
       // setEffectiveTime(today);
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
              .post(`common/getfsmcommonselectbyhierarchy/Location Mapping/-1/0/0/`)
              .then((res) => {
                setLocationMappingData(res.data.res);
               // console.log(res.data.res);
              });
          };
          const loadDiscountTypeOptions = () => {
            //debugger
             instance
              .post(`common/getdropdowndiscounttypemode/`)
              .then((res) => {
                setDiscountTypeData(res.data.res);
               // console.log(res.data.res);
              });
          };

    const schema = Yup.object().shape({
        id: Yup.string(),
        itemid: Yup.string().required('Item Name is required'),
        storeid: Yup.string(),
        locationmappingid: Yup.string(),
        effectivedate:Yup.string().required('Date is required'),
        //effectivetime:Yup.string(),
        rate:Yup.string().required('Sale Rate is required'),
        discountamount:Yup.string(),
        discounttype:Yup.string(),
        localrate:Yup.string().required('Local Rate is required')
    });
    function resetForm(e) {
       // e.preventDefault();
       setSelectedStore({value: 0, label: ""});
       setSelectedItem({value: 0, label: ""});
       setSelectedlocationmapping({value: 0, label: ""});
       setSelectedDiscountType({value: 0, label: "Fixed"});
        reset();
        getDate();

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
        if(selectedItem.value>0 && data.rate>0 && data.localrate>0)
        {
            //debugger;
            data.id = 0;
            data.active = 1;
            data.ssogno=0;        
            data.effectivedate=effectiveDate;
        //  data.effectivetime=effectiveTime;
            data.itemid=selectedItem.value;
            data.storeid=selectedStore.value;
            data.locationmappingid=selectedLocationmapping.value;
            data.discounttype=selectedDiscountType.value;
            var fdata = { ...data, ...globalValue };
            await instance.post('fsm_salesrate/createupdate', JSON.stringify(fdata))
                .then(res => (res.data.res.id > 0? toast.success(res.data.res.result) : toast.warning(res.data.res.result)), reset())
                .catch(error => console.log(error))
        }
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
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedItem({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedItem.label ? selectedItem.label : "", value: selectedItem.value ? selectedItem.value : ""}}
                                        />
                                    )}
                                    rules={{ required: "Please Select" }}
                                    />
                                </div>
                            </div> 

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Store:</label>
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
                                    />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Location Mapping:</label>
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
                                    />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required">Effective Date:</label>
                                <div className="col-md-8 ">
                                    <input type="date" style={inputStyle} name="effectivedate" defaultValue={effectiveDate} onChange={(e) => { setEffectiveDate(e.target.value); }} ref={register} />
                                    {errors.effectivedate && <span style={{ color: "hotpink" }}>{errors.effectivedate.message}</span>}
                                </div>
                            </div>

                          { /* <div className="row form-group" >
                                <label className="col-md-3  control-label">Effective Time:</label>
                                <div className="col-md-8 ">
                                    <input type="time" style={inputStyle} name="effectivetime" defaultValue={effectiveTime} onChange={(e) => { setEffectiveTime(e.target.value); }} ref={register} />
                                </div>
                                    </div>*/}

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required">Sales Rate:</label>
                                <div className="col-md-8 ">
                                    <input type="float" style={inputStyle} name="rate" placeholder="Enter Sales Rate" ref={register} />
                                    {errors.rate && <span style={{ color: "hotpink" }}>{errors.rate.message}</span>}
                                </div>
                            </div>
                            
                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Discount Amount:</label>
                                <div className="col-md-8 ">
                                    <input type="float" style={inputStyle} name="discountamount" defaultValue={0} placeholder="Enter Discount Amount" ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Discount Mode:</label>
                                <div className="col-md-8">
                                <Controller
                                    control={control}
                                    name="discounttype"
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={discountTypeData ? discountTypeData : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedDiscountType({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedDiscountType.label ? selectedDiscountType.label : "", value: selectedDiscountType.value ? selectedDiscountType.value : ""}}
                                        />
                                    )}
                                    />
                                </div>
                            </div>
                            
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required">Local Rate:</label>
                                <div className="col-md-8 ">
                                    <input type="float" style={inputStyle} name="localrate" placeholder="Enter Local Rate" ref={register} />
                                    {errors.localrate && <span style={{ color: "hotpink" }}>{errors.localrate.message}</span>}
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

export default CreateSalesRate
