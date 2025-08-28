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

function EditMesurementUnit() {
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
        bnshortname:'',
        parentid:0,
        calculatedoperator:3,
        calculatedvalue:1
    }
    const [editdata, seteditdata] = useState(initialValue);
    const [parentData,setParentData]=useState([]);
    const [selectedParent, setSelectedParent] = useState({ value: 0, label: ""});
    
    const [calculatedOperatorData,setCalculatedOperatorData]=useState([]);
    const [selectedCalculatedOperator, setSelectedCalculatedOperator] = useState({ value: 3, label: "Multiply (*)"});
    

    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 

            GetByID();
            loadParentOptions();
            loadCalculatedOperatorOptions();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, []);

    const GetByID = async () => {
        const result = await instance.post(`fsm_mesurementunt/getbyid/${Id}`);
        seteditdata(result.data.res);
        setSelectedParent({value:result.data.res.parentid,label:result.data.res.parentname});
        setSelectedCalculatedOperator({value:result.data.res.calculatedoperator,label:result.data.res.calculatedoperatorname});
    };
    
    const loadParentOptions = () => {
        //debugger
         instance
          .post(`common/getdropdownfsmmesurementunit`)
          .then((res) => {
            setParentData(res.data.res);
           // console.log(res.data.res);
          });
      };
      const loadCalculatedOperatorOptions = () => {
          //debugger
           instance
            .post(`common/getdropdownfsmcalculatedoperator`)
            .then((res) => {
                setCalculatedOperatorData(res.data.res);
             // console.log(res.data.res);
            });
        };


    const schema = Yup.object().shape({
        id: Yup.string(),
        name: Yup.string().required('Mesurement Unit Name is required'),
        bnname:Yup.string(),
        shortname: Yup.string().required('Mesurement Unit Short Name is required'),
        bnshortname:Yup.string(),
        parentid:Yup.string(),
        calculatedoperator:Yup.string(),
        calculatedvalue:Yup.string()
    });
    
  const { register,control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });

    const onSubmit = async (data) => {
        
        data.active = 1;
        data.ssogno=0;
        data.calculatedvalue=data.calculatedvalue==0?1:data.calculatedvalue;
        data.parentid=selectedParent.value;
        data.calculatedoperator=selectedCalculatedOperator.value;
        var fdata = { ...data, ...globalValue };
        //console.log(fdata);
        await instance.post('fsm_mesurementunt/createupdate', JSON.stringify(fdata))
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
                                        <label className="col-md-3  control-label required"  >Short Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="shortname" defaultValue={editdata.shortname} placeholder="Enter Measurement Unit Short Name" ref={register} />
                                            {errors.shortname && <span style={{ color: "hotpink" }}>{errors.shortname.message}</span>}
                                        </div>
                                    </div>
                                    
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Bangla Short Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="bnshortname" defaultValue={editdata.bnshortname} placeholder="Enter Measurement Unit Bangla Short Name" ref={register} />
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required">Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="name" defaultValue={editdata.name} placeholder="Enter Measurement Unit Name" ref={register} />
                                            {errors.name && <span style={{ color: "hotpink" }}>{errors.name.message}</span>}
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Bangla Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="bnname" defaultValue={editdata.bnname} placeholder="Enter Measurement Unit Bangla Name" ref={register} />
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
                                        <label className="col-md-3  control-label">Calculated Operator:</label>
                                        <div className="col-md-8">
                                        <Controller
                                            control={control}
                                            name="calculatedoperator"
                                            render={({ onChange}) => (
                                                <Select
                                                styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                options={calculatedOperatorData ? calculatedOperatorData : []}
                                                onChange={(val) => { onChange((val.value, val.label), setSelectedCalculatedOperator({ label: val.label, value: val.value})); }}
                                                value={{ label: selectedCalculatedOperator.label, value: selectedCalculatedOperator.value}}
                                                />
                                            )}
                                            />
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Calculated Value:</label>
                                        <div className="col-md-8 ">
                                            <input type="number" style={inputStyle} name="calculatedvalue" value={editdata.calculatedvalue} min="0" step="1" ref={register} />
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

export default EditMesurementUnit
