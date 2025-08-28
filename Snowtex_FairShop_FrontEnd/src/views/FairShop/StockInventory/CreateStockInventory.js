import React, { useContext, useState,useEffect } from 'react';
import { useForm,Controller } from 'react-hook-form';
import  Select from "react-select";
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useHistory,useParams } from 'react-router';
import { toast } from 'react-toastify';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import $ from "jquery";

function CreateStockInventory() {
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const globalValue = useContext(GlobalValue);

    const { Id } = useParams(); 
    useEffect(() => {    
     let left =$(document).scrollLeft();
     let top =$(document).scrollTop(); 

        getDate();
        if(Id<4){
         loadItemOptions(Id,0); 
        }
   
        loadStoreOptions();
        loadLocationMappingOptions(); 

      $(document).scrollLeft(left);
      $(document).scrollTop(top);
        //console.log(Id) ;
   if(Id == 5){
    GetInventoryCommonData(1); // load Company 
    GetInventoryCommonData(2); // load Store  
   }

     }, []);


    const history = useHistory();
    const [storeData,setStoreData]=useState([]);
    const [selectedStore, setSelectedStore] = useState({ value: 0, label: ""});

      const [inventoryCompanyData,setInventoryCompanyData] = useState([]);
    const [selectedinventoryCompanyData,setSelectedInventoryCompanyData] = useState([]);

    const [inventoryStoreData,setInventoryStoreData]=useState([]);

    const [filterInventoryStore,setFilterInventoryStore] = useState([]); 
     const [selectedInventoryStore, setSelectedInventoryStore] = useState({ value: 0, label: ""});


  

    const [itemData,setItemData]=useState([]);
    const [selectedItem, setSelectedItem] = useState({ value: 0, label: ""});

    const [LocationMappingData,setLocationMappingData]=useState([]);
    const [selectedLocationmapping, setSelectedlocationmapping] = useState({ value: 0, label: ""});
 
    const [transactionDate, setTransactionDate] = useState(null);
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
        setTransactionDate(today);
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

          const loadItemOptions = (x,storeId) => {
             setItemData([]);
             setSelectedItem({ value: 0, label: ""}) 
            debugger
            if(parseInt(x)>3){ 
                instance
                 .post(`common/getfsmcommonselectbyhierarchy/ItemInventory/0/${storeId}/0`) 
                 .then((res) => {
                   setItemData(res.data.res);
                 });
            }
            else{
             instance
              .post(`common/getfsmcommonselectbyhierarchy/Item/-1/0/0`)
              .then((res) => {
                setItemData(res.data.res);
              });
            }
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
        itemid: Yup.string().required('Item is required'),
        storeid: Yup.string().required('Store is required'),
        locationmappingid: Yup.string(),
        transactiondate:Yup.string().required('Transaction date is required'),
        quantity:Yup.number().required('Quantity is required'),
        purchaserate:Yup.number(),
        comments:Yup.string() 
    });
    function resetForm(e) {
       // e.preventDefault();
       setSelectedStore({value: 0, label: ""});
       setSelectedItem({value: 0, label: ""});
       setSelectedlocationmapping({value: 0, label: ""});
        reset();
        getDate();
        setSelectedInventoryCompanyData({value: 0, label: ""});
        setSelectedInventoryStore({value: 0, label: ""});
    }
    const backToList = () => {
        history.goBack();
        reset();

    }

    const { register, control, handleSubmit, errors, reset, setValue } = useForm({
        mode: 'onTouched',
        resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false })
    });

    const onSubmit = async (data) => {
        debugger;
        if ( Id == 4 && (!data.comments || data.comments.trim() === '')) {
            toast.warning('Please add comments before submit damage!');
            return;
          } 
          if ( Id == 5 && parseInt(selectedInventoryStore.value ) < 1 ) {
            toast.warning('Please select inventory store!');
            return;
          } 

        if(selectedStore.value>0 && selectedItem.value>0){
        data.id = 0;
        data.active = 1;
        data.ssogno=0;    
        data.isopening=1;   
        data.transactiondate=transactionDate;
        data.transactiontypeid=Id;
        data.salesamount=0;
        data.lastsalesrate=0;
        data.lastqty=0;
        data.balance=0;
        data.itemid=selectedItem.value;
        data.storeid=selectedStore.value;
        data.locationmappingid=selectedLocationmapping.value;
        data.inventoryStoreId = selectedInventoryStore.value; 
        var fdata = { ...data, ...globalValue };

        await instance.post('fsm_stockinventory/createupdate', JSON.stringify(fdata))
            .then(res => (res.data.res.id > 0? toast.success(res.data.res.result) : toast.warning(res.data.res.result)), reset())
            .catch(error => console.log(error))
        }
        else
            toast.warning('Please select your required fields !!');
    }
 

       const GetInventoryCommonData = (loadoption) => {  
            //debugger
             instance
              .get(`common/GetInventoryCommonData?loadoption=${loadoption}`) 
              .then((res) => {
                if(loadoption==1){
                        setInventoryCompanyData(res.data.res); 
                }else if(loadoption==2){
                       setInventoryStoreData(res.data.res);  
                }
            
               // console.log(res.data.res);
              });
          };

    return (
        <div>
            <ToastLoad />
            <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
                <div className="row ">
                    <div className="col-md-6">
                        <div className="form-horizontal">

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
                                        onChange={(val) => {
                                            setSelectedStore({ label: val.label, value: val.value });
                                            onChange(val.value); // this is react-hook-form's onChange
                                            if (parseInt(Id) > 3) {
                                                loadItemOptions(Id, val.value);
                                                // rate
                                                
                                            }
                                        }}

                                        value={{ label: selectedStore.label ? selectedStore.label : "", value: selectedStore.value ? selectedStore.value : ""}}
                                        />
                                    )}
                                    rules={{ required: "Please Select" }}
                                    />
                                    {errors.storeid && <span style={{ color: "hotpink" }}>{errors.storeid.message}</span>}
                                </div>
                            </div>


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
                                            onChange={(val) => {
                                            setSelectedItem({ label: val.label, value: val.value });
                                            onChange(val.value);

                                            if (Id > 3) {
                                                    const selectedItem = itemData.find(x => x.value == val.value);
                                                    if (selectedItem) {
                                                    setValue('purchaserate', selectedItem.rate);
                                            } else {
                                                 setValue('purchaserate', 0); 
                                            }
                                            }
                                            }}


                                        value={{ label: selectedItem.label ? selectedItem.label : "", value: selectedItem.value ? selectedItem.value : ""}}
                                        />
                                    )}
                                    rules={{ required: "Please Select" }}
                                    />
                                    {errors.itemid && <span style={{ color: "hotpink" }}>{errors.itemid.message}</span>}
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
                                <label className="col-md-3  control-label required">Transaction Date:</label>
                                <div className="col-md-8 ">
                                    <input type="date" style={inputStyle} name="transactiondate" defaultValue={transactionDate} onChange={(e) => { setTransactionDate(e.target.value); }} ref={register} />
                                    {errors.transactiondate && <span style={{ color: "hotpink" }}>{errors.transactiondate.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required">{Id == 4 ? 'Damage' : Id == 5? 'Transfer' : 'Purchase'} Quantity:</label>
                                <div className="col-md-8 ">
                                    <input type="number" style={inputStyle} name="quantity" placeholder="Enter your quantity" ref={register} />
                                    {errors.quantity && <span style={{ color: "hotpink" }}>{errors.quantity.message}</span>}
                                </div>
                            </div>
                           { Id!=4?(
                            <div className="row form-group" >
                                <label className="col-md-3  control-label"> {Id==1?'Purchase':'Transfer'}  Rate:</label>
                                <div className="col-md-8 ">
                                    <input type="float" style={inputStyle} name="purchaserate" placeholder="Enter Purchase Rate" defaultValue={0} ref={register} />                                    
                                </div>
                            </div>):''}
                            
                            <div className="row form-group" >
                                <label className={`col-md-3 control-label ${Id == 4 ? 'required' : ''}`}>Remarks:</label>  
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="comments" ref={register} />
                                </div>
                            </div>

                                {Id==5&&(
                                <>
                                    <div className="row form-group" >
                                 <div  className="col-md-3 control-label ">
                                </div>
                                <div className="col-md-8">
                                 <h4>Select Your Inventory Store to Transfer Item.</h4>
                              </div>
                                    </div>

                      <div className="row form-group" >
                            <label className="col-md-3  control-label required"> Inventory Company:</label>
                            <div className="col-md-8">
                            <Controller
                                control={control}
                                name="inventorycompanyid"
                                render={({ onChange }) => (
                                    <Select
                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                    options={ inventoryCompanyData? inventoryCompanyData : []}
                                    onChange={(val) => { onChange((val.value, val.label),
                                         setSelectedInventoryCompanyData({ label: val.label, value: val.value})); 
                                         setFilterInventoryStore(inventoryStoreData.filter(x=>x.companyId ==val.value)); 
                                        
                                        }}
                                    value={{ label:selectedinventoryCompanyData.label ? selectedinventoryCompanyData.label : "", value: selectedinventoryCompanyData.value ? selectedinventoryCompanyData.value : ""}}
                                    />
                                )}
                                //rules={{ required: "Please Select" }}
                                />
                                {errors.inventorycompanyid && <span style={{ color: "hotpink" }}>{errors.storeid.message}</span>}
                            </div>
                        </div>


                            <div className="row form-group" >
                            <label className="col-md-3  control-label required">Inventory Store:</label>
                            <div className="col-md-8">
                            <Controller
                                control={control}
                                name="inventorystoreid"
                                render={({ onChange }) => (
                                    <Select
                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                    options={filterInventoryStore ? filterInventoryStore : []}
                                    onChange={(val) => { onChange((val.value, val.label), setSelectedInventoryStore({ label: val.label, value: val.value})); }}
                                    value={{ label: selectedInventoryStore.label ? selectedInventoryStore.label : "", value: selectedInventoryStore.value ? selectedInventoryStore.value : ""}}
                                    />
                                )}
                                //rules={{ required: "Please Select" }}
                                />
                                {errors.inventorystoreid && <span style={{ color: "hotpink" }}>{errors.storeid.message}</span>}
                            </div>
                        </div>
                                </>
                                )}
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

export default CreateStockInventory
