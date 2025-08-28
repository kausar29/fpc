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

function EditBrand() {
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
        shortname: '',
        serialno:0,
        parentid:0
    }
    const [editdata, seteditdata] = useState(initialValue);

    const [parentData,setParentData]=useState([]);
    const [selectedParent, setSelectedParent] = useState({ value: 0, label: ""});

    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 
       
            GetByID();
            loadParentOptions();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, []);

    const GetByID = async () => {
        const result = await instance.post(`fsm_brand/getbyid/${Id}`);
        seteditdata(result.data.res);
        setSelectedParent({value:result.data.res.parentid,label:result.data.res.parentname});
    };
    
    const loadParentOptions = () => {
        //debugger
         instance
          .post(`common/getdropdownfsmbrand`)
          .then((res) => {
            setParentData(res.data.res);
           // console.log(res.data.res);
          });
      };

    const schema = Yup.object().shape({
        id: Yup.string(),
        name: Yup.string().required('Brand Name is required'),
        bnname:Yup.string(),
        shortname: Yup.string().required('Brand ShortName is required'),
        parentid:Yup.string(),
        serialno:0
    });
    
    const { register,control, handleSubmit, errors, reset } = useForm({  resolver: yupResolver(schema) });

    const onSubmit = async (data) => {
        
        data.active = 1;
        data.ssogno=0;
        data.parentid=selectedParent.value;

        var fdata = { ...data, ...globalValue };
        //console.log(fdata);
        await instance.post('fsm_brand/createupdate', JSON.stringify(fdata))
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
                                        <label className="col-md-3  control-label required">ShortName:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="shortname" defaultValue={editdata.shortname} placeholder="Enter Brand ShortName" ref={register} />
                                            {errors.shortname && <span style={{ color: "hotpink" }}>{errors.shortname.message}</span>}
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required">Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="name" defaultValue={editdata.name} placeholder="Enter Brand Name" ref={register} />
                                            {errors.name && <span style={{ color: "hotpink" }}>{errors.name.message}</span>}
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Bangla Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="bnname" defaultValue={editdata.bnname} placeholder="Enter Brand Bangla Name" ref={register} />
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Serial No:</label>
                                        <div className="col-md-8 ">
                                            <input type="number" style={inputStyle} name="serialno"  defaultValue={editdata.serialno} min="0" step="1" ref={register} />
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

export default EditBrand
