import React, { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useHistory, useParams } from 'react-router';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import LoaderBar from 'src/reusable/LoaderBar';
import $ from "jquery";

function EditVoucherType() {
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
    }
    const [editdata, seteditdata] = useState(initialValue);

    const [selectedParent, setSelectedParent] = useState({ value: 0, label: ""});

    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 
       
            GetByID();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, []);

    const GetByID = async () => {
        const result = await instance.post(`fsm_vouchertype/getbyid/${Id}`);
        seteditdata(result.data.res);
        setSelectedParent({value:result.data.res.parentid,label:result.data.res.parentname});
    };
    

    const schema = Yup.object().shape({
        id: Yup.string(),
        name: Yup.string().required('VoucherType Name is required'),
        bnname:Yup.string(),
        code: Yup.string().required('Voucher Type Code is required')
    });
    
    const { register,control, handleSubmit, errors, reset } = useForm({  resolver: yupResolver(schema) });

    const onSubmit = async (data) => {
        
        data.active = 1;
        data.ssogno=0;

        var fdata = { ...data, ...globalValue };
        //console.log(fdata);
        await instance.post('fsm_vouchertype/createupdate', JSON.stringify(fdata))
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
                                            <input type="text" style={inputStyle} name="code" defaultValue={editdata.code} placeholder="Enter Voucher Type ShortName" ref={register} />
                                            {errors.code && <span style={{ color: "hotpink" }}>{errors.code.message}</span>}
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required">Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="name" defaultValue={editdata.name} placeholder="Enter Voucher Type Name" ref={register} />
                                            {errors.name && <span style={{ color: "hotpink" }}>{errors.name.message}</span>}
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Bangla Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="bnname" defaultValue={editdata.bnname} placeholder="Enter Voucher Type Bangla Name" ref={register} />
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

export default EditVoucherType
