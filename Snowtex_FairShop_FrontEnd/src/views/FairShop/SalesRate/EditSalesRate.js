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

function EditSalesRate() {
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
        itemid: 0,
        storeid: 0,
        locationmappingid: 0,
        effectivedate:'',
        //effectivetime:Yup.string(),
        rate:0,
        discountamount:0,
        discounttype:0,
        localrate:0
    }
    const [editdata, seteditdata] = useState(initialValue);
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

    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 
            GetByID();
            loadStoreOptions();
            loadItemOptions();
            loadLocationMappingOptions();
            loadDiscountTypeOptions();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, []);

    const GetByID = async () => {
        const result = await instance.post(`fsm_salesrate/getbyid/${Id}`);
        seteditdata(result.data.res);        
        setEffectiveDate(handleDateChange(result.data.res.effectivedate));
        setSelectedStore({value:result.data.res.storeid,label:result.data.res.storename});
        setSelectedItem({value:result.data.res.itemid,label:result.data.res.itemname});
        setSelectedlocationmapping({value:result.data.res.locationmappingid,label:result.data.res.locationname});
        setSelectedDiscountType({value:result.data.res.discounttype,label:result.data.res.discounttypemode});
        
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
    const { register,control, handleSubmit, errors, reset } = useForm({  resolver: yupResolver(schema) });

    const onSubmit = async (data) => {
        if(selectedItem.value>0 && data.rate>0 && data.localrate>0)
        {
            data.active = 1;
            data.ssogno=0;       
            data.effectivedate=effectiveDate;
        //  data.effectivetime=effectiveTime;
            data.itemid=selectedItem.value;
            data.storeid=selectedStore.value;
            data.locationmappingid=selectedLocationmapping.value;
            data.discounttype=selectedDiscountType.value;

            var fdata = { ...data, ...globalValue };
            //console.log(fdata);
            await instance.post('fsm_salesrate/createupdate', JSON.stringify(fdata))
                .then(res => history.goBack())
                .catch(error => console.log(error))
                .finally(reset());
        }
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
                                    defaultValue={editdata.storeid}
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
                                    defaultValue={editdata.locationmappingid}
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
                                    <input type="float" style={inputStyle} name="rate" defaultValue={editdata.rate} placeholder="Enter Sales Rate" ref={register} />
                                    {errors.rate && <span style={{ color: "hotpink" }}>{errors.rate.message}</span>}
                                </div>
                            </div>
                            
                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Discount Amount:</label>
                                <div className="col-md-8 ">
                                    <input type="float" style={inputStyle} name="discountamount" defaultValue={editdata.discountamount} placeholder="Enter Discount Amount" ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Discount Mode:</label>
                                <div className="col-md-8">
                                <Controller
                                    control={control}
                                    name="discounttype"
                                    defaultValue={editdata.discounttype}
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
                                    <input type="float" style={inputStyle} name="localrate" defaultValue={editdata.localrate} placeholder="Enter Local Rate" ref={register} />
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

export default EditSalesRate
