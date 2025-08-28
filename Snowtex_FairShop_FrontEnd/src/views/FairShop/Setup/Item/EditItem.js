import React, { useContext, useEffect, useState , useRef} from 'react';
import { useForm,Controller } from 'react-hook-form';
import  Select from "react-select";
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useHistory, useParams } from 'react-router';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import LoaderBar from 'src/reusable/LoaderBar';
import ImageBaseURL from 'src/axios/ImageUrl';


import $ from "jquery";

function EditItem() {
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
        name: '',
        bnname:'',
        code: '',
        barcode:'',
        serialno:0,
        parentid:0,
        mesurementunitid:0,
        itemspecification:'',
        hierarchyid:0,
        itemgroupid:0,
        weight:0
    }
    const [editdata, seteditdata] = useState(initialValue);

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
    const [defaultImageUrl, setDefaultImageUrl] = useState('');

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
    

    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 

            GetByID();            
            loadCategoryOptions();
            loadParentOptions();
            loadMesurementUnitOptions();
            loadBrandOptions();

      $(document).scrollLeft(left);
      $(document).scrollTop(top);
    }, []);

    const GetByID = async () => {
       debugger; 
        const result = await instance.post(`fsm_item/getbyid/${Id}`);
        seteditdata(result.data.res);
        setcheckbox(result.data.res.debitorcredit==1?true:false);
        setcheckboxBalaceReduce(result.data.res.isNotBalaceReduce==1?true:false); 
        setCheckIsDirectSale(result.data.res.isDirectSale ==1 ? true: false);  
        

        console.log("isDirectSale",result.data.res.isDirectSale); 

        setSelectedParent({value:result.data.res.parentid,label:result.data.res.parentname});
        setSelectedMesurementUnit({value:result.data.res.mesurementunitid,label:result.data.res.mesurementunitname});
        setSelectedBrand({value:result.data.res.hierarchyid,label:result.data.res.powername});
        setSelectedCategory({ value: result.data.res.itemgroupid, label: result.data.res.itemgroupname});
        console.log(result.data.res);
        setDefaultImageUrl(`${ImageBaseURL}${result.data.res.code}.JPG`);
        console.log( defaultImageUrl);
    };
    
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
        barcode:Yup.string(),
        code: Yup.string().required('Item Code is required'),
        parentid:Yup.string(),
        serialno:0,
        mesurementunitid:Yup.string().required('Mesurement Unit is required'),
        hierarchyid:Yup.string(),
        itemspecification:Yup.string(),
        itemgroupid: Yup.string(),
        weight:Yup.string()
    });
    
    const { register,control, handleSubmit, errors, reset } = useForm({  resolver: yupResolver(schema) });

    const onSubmit = async (data) => {
        
        debugger;
        data.active = 1;
        data.ssogno=0;
        data.mesurementunitid=selectedMesurementUnit.value;
        data.hierarchyid=selectedBrand.value;
        data.parentid=selectedParent.value;
        data.itemgroupid=selectedCategory.value;
        data.debitorcredit=checkbox?1:0;
        data.base64imagedata = base64; 
        data.isNotBalaceReduce= checkboxBalaceReduce?1:0; 
        data.isDirectSale = checkIsDirectSale?1:0;

        var fdata = { ...data, ...globalValue };
        console.log(fdata); 
        console.log(fdata);
        await instance.post('fsm_item/createupdate', JSON.stringify(fdata))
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
                                        <label className="col-md-3  control-label required">Code:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="code" defaultValue={editdata.code} placeholder="Enter Item Code" ref={register} />
                                            {errors.code && <span style={{ color: "hotpink" }}>{errors.code.message}</span>}
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">BarCode:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="barcode" defaultValue={editdata.barcode} placeholder="Enter Item BarCode" ref={register} />
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required">Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="name" defaultValue={editdata.name} placeholder="Enter Item Name" ref={register} />
                                            {errors.name && <span style={{ color: "hotpink" }}>{errors.name.message}</span>}
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Bangla Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="bnname" defaultValue={editdata.bnname} placeholder="Enter Item Bangla Name" ref={register} />
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Specification:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="itemspecification" defaultValue={editdata.itemspecification} placeholder="Enter Specification" ref={register} />
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Weight:</label>
                                        <div className="col-md-8 ">
                                            <input type="number" style={inputStyle} name="weight" min="0" step="1" defaultValue={editdata.weight} ref={register} />
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Serial No:</label>
                                        <div className="col-md-8 ">
                                            <input type="number" style={inputStyle} name="serialno"  defaultValue={editdata.serialno} min="0" step="1" ref={register} />
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Mesurement Unit:</label>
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
                                        <label className="col-md-3  control-label">Brand:</label>
                                        <div className="col-md-8">
                                        <Controller
                                            control={control}
                                            name="hierarchyid"
                                            defaultValue={editdata.hierarchyid}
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
                                        <label className="col-md-3  control-label">Itme Group:</label>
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
                                         <img src={preview ? preview : defaultImageUrl}  alt="upload product Image" style={{ width: '245px', height: '245px' }}/>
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
                                                    checked={checkbox}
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
                                            checked={checkboxBalaceReduce} 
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
                                            checked = {checkIsDirectSale} 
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

export default EditItem
