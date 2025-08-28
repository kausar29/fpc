import React, { useContext, useState,useEffect , useRef} from 'react';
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
        
            loadCategoryOptions();
            loadParentOptions();
            loadMesurementUnitOptions();
            loadBrandOptions();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
     }, []);

    const history = useHistory();
    const [checkbox, setcheckbox] = useState(false);
    const [checkboxBalaceReduce, setcheckboxBalaceReduce] = useState(false);
    const [checkIsDirectSale, setCheckIsDirectSale] = useState(false);


    const [parentData,setParentData]=useState([]);
    const [selectedParent, setSelectedParent] = useState({ value: 0, label: ""});
    
    const [categoryData, setCategoryData] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState({ value: 0, label: ""});
    
    const [mesurementUnitData,setMesurementUnitData]=useState([]);
    const [selectedMesurementUnit, setSelectedMesurementUnit] = useState({ value: 0, label: ""});
    
    const [brandData,setBrandData]=useState([]);
    const [selectedBrand, setSelectedBrand] = useState({ value: 0, label: ""});

    //Image Upload 
    const [preview, setPreview] = useState('');
    const fileInputRef = useRef(null); 
    const [base64, setBase64] = useState('');

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
          setPreview(URL.createObjectURL(file));
          // Convert image to base64
          const reader = new FileReader();
          reader.onloadend = () => {
            const base64String = reader.result;
            setBase64(removeDataUrlPrefix(base64String));
            console.log('Base64:', base64); 
          };
          reader.readAsDataURL(file); 
        }
      };

        const removeDataUrlPrefix = (dataUrl) => {
          return dataUrl.replace(/^data:image\/[a-zA-Z]+;base64,/, '');
        };
        const triggerFileInput = () => {
          fileInputRef.current.click(); // Trigger the file input click
        };
    //Image Upload END 

    
    const loadCategoryOptions = () => {   
        instance
        .post(`common/getdropdownpermitcalltype/fsm_item_groups/${globalValue.userid}/1`)
        .then((res) => { setCategoryData(res.data.res);});
    }
    const loadParentOptions = () => {
        //debugger
         instance
          .post(`common/getdropdownfsmitem`)
          .then((res) => {
            setParentData(res.data.res);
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
        
        const loadBrandOptions = () => {
            //debugger
             instance
              .post(`common/getfsmcommonselectbyhierarchy/Brand/-1/0/0`)
              .then((res) => {
                setBrandData(res.data.res);
               // console.log(res.data.res);
              });
          };
          
    const schema = Yup.object().shape({
        id: Yup.string(),
        name: Yup.string().required('Item Name is required'),
        bnname:Yup.string(),
        code: Yup.string().required('Item Code is required'),
        barcode: Yup.string(),
        parentid:Yup.string(),
        serialno:0,
        mesurementunitid:Yup.string().required('Mesurement Unit is required'),
        hierarchyid:Yup.string(),
        itemspecification:Yup.string(),
        itemgroupid: Yup.string(),
        weight:Yup.string()
    });
    function resetForm(e) {
       // e.preventDefault();
       setSelectedParent({value: 0, label: ""});
       setSelectedMesurementUnit({value: 0, label: ""});
        setSelectedBrand({value: 0, label: ""});
        setSelectedCategory({ value: 0, label: ""});
        setcheckbox(false);
        setcheckboxBalaceReduce(false);
        setCheckIsDirectSale(false); 
        reset();
        setPreview('');
        setBase64(''); 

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
       // debugger;
        data.id = 0;
        data.active = 1;
        data.ssogno = 0;
        data.mesurementunitid=selectedMesurementUnit.value;
        data.hierarchyid=selectedBrand.value;
        data.parentid=selectedParent.value;
        data.itemgroupid=selectedCategory.value;
        data.debitorcredit= checkbox?1:0;
        data.base64imagedata = base64; 
        data.code =  data.code.replace(/\s+/g, ''); 
        data.isNotBalaceReduce= checkboxBalaceReduce?1:0; 
        data.isDirectSale = checkIsDirectSale?1:0; 
        var fdata = { ...data, ...globalValue };
        console.log(fdata);

        await instance.post('fsm_item/createupdate', JSON.stringify(fdata))
            .then(res =>
                
                 (res.data.res.id > 0? toast.success(res.data.res.result) : toast.warning(res.data.res.result)), reset(),
                 setPreview(''),
                 setBase64('')
                )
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
                                <label className="col-md-3  control-label required">Code:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="code" placeholder="Enter Item Code" ref={register} />
                                    {errors.code && <span style={{ color: "hotpink" }}>{errors.code.message}</span>}
                                </div>
                            </div> 

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">BarCode:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="barcode" placeholder="Enter Item BarCode" ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required">Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="name" placeholder="Enter Item Name" ref={register} />
                                    {errors.name && <span style={{ color: "hotpink" }}>{errors.name.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Bangla Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="bnname" placeholder="Enter Item Bangla Name" ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Specification:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="itemspecification" placeholder="Enter Specification" ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Weight:</label>
                                <div className="col-md-8 ">
                                    <input type="number" style={inputStyle} name="weight" min="0" step="1" defaultValue={1} ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Serial No:</label>
                                <div className="col-md-8 ">
                                    <input type="number" style={inputStyle} name="serialno" min="0" step="1" defaultValue={0} ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Mesurement Unit:</label>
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
                                <label className="col-md-3  control-label">Brand:</label>
                                <div className="col-md-8">
                                <Controller
                                    control={control}
                                    name="hierarchyid"
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={brandData ? brandData : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedBrand({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedBrand.label ? selectedBrand.label : "", value: selectedBrand.value ? selectedBrand.value : ""}}
                                        />
                                    )}
                                    rules={{ required: "Please Select" }}
                                    />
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
              
                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Item Group:</label>
                                <div className="col-md-8">
                                <Controller
                                    control={control}
                                    name="itemgroupid"
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={categoryData ? categoryData : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedCategory({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedCategory.label ? selectedCategory.label : "", value: selectedCategory.value ? selectedCategory.value : ""}}
                                        />
                                    )}
                                    />
                                </div>
                            </div>

  
                            <div className="row form-group" >
                                <label className="col-md-3  control-label"></label>
                                <div className="col-md-8 " style={{textAlign:"left"}}>
                                <input type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }}  ref={fileInputRef} />
                                <div>
                                <div  style={{ width: '250px', height: '250px', border:"1px solid #ccc", padding:"3px 3px" }}>
                                  <img  src={preview} alt="upload product Image"  style={{ width: '245px', height: '245px' }} />
                                </div>
                               
                                <button type="button" style={{marginTop:"8px", width:"250px"}} className="btn btn-info" onClick={triggerFileInput}>Upload Image</button> 
                                </div>
                                </div>
                            </div>


                            <div className="row form-group">
                                <div className="col-md-3 "></div>
                                <div className="col-md-8 ">
                                    <label>
                                        <input
                                            type="checkbox"
                                            name="ispolyused"
                                            onChange={(e) => { setcheckbox(e.target.checked); }}
                                            defaultChecked={checkbox}
                                            ref={register}
                                            style={{ marginRight: "10px" }}
                                        />{" "}
                                      If you want to used ploy?
                                    </label>
                                </div>
                            </div>

                            <div className="row form-group">
                                <div className="col-md-3 "></div>
                                <div className="col-md-8 ">
                                    <label>
                                        <input
                                            type="checkbox"
                                            name="isNotBalaceReduce"
                                            onChange={(e) => { setcheckboxBalaceReduce(e.target.checked); }}
                                            defaultChecked={checkboxBalaceReduce} 
                                            ref={register}
                                            style={{ marginRight: "10px" }}
                                        />{" "}
                                      No Balance Calculation? 
                                    </label>
                                </div>
                            </div>
                              <div className="row form-group">
                                <div className="col-md-3 "></div>
                                <div className="col-md-8 ">
                                    <label>
                                        <input
                                            type="checkbox"
                                            name="isDirectSale"
                                            onChange={(e) => { setCheckIsDirectSale(e.target.checked); }}
                                            defaultChecked={checkIsDirectSale} 
                                            ref={register}
                                            style={{ marginRight: "10px" }}
                                        />{" "}
                                         Is Direct Sale? 
                                    </label>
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

export default CreateItem
