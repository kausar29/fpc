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
 
function CreateTransactionType() {
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const globalValue = useContext(GlobalValue);

    useEffect(() => { 
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 
            
            loadTransactionTypeGroupOptions(); 
            loadAccountAssignData();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
     }, []);

    const history = useHistory();
    const [transactiontypeGroupData,setTransactionTypeGroupData]=useState([]);
    const [selectedTransactionTypeGroup, setSelectedTransactionTypeGroup] = useState({ value: 0, label: ""});
    const [accountHeadData,setAccountHeadData]=useState([]);
    const [selectedDebitAccountHeadId, setSelectedDebitAccountHeadId] = useState({ value: 0, label: ""});
    const [selectedCreditAccountHeadId, setSelectedCreditAccountHeadId] = useState({ value: 0, label: ""});

    
    const loadTransactionTypeGroupOptions = () => {
        //debugger
         instance
          .post(`common/getdropdownfsmstockinventorytype`)
          .then((res) => {
            debugger;
            setTransactionTypeGroupData(res.data.res);
           // console.log(res.data.res);
          });
      };

      const loadAccountAssignData = () => {
        instance
          .post(`common/getdropdownaccounthead`)
          .then((res) =>{
            setAccountHeadData(res.data.res);
          }
        ); 
      };


    const schema = Yup.object().shape({
        id: Yup.string(),
        name: Yup.string().required('TransactionType Name is required'),
        bnname:Yup.string(),
        serialno:Yup.string(),
        debitorcredit:Yup.string(),
        itemgroupid:Yup.string(),
    });
    function resetForm(e) {
       // e.preventDefault();
       setSelectedTransactionTypeGroup({value: 0, label: ""});
       setSelectedDebitAccountHeadId({value: 0, label: ""}); 
       setSelectedCreditAccountHeadId({value: 0, label: ""});  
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
        data.serialno=selectedTransactionTypeGroup.value;
        data.debitorcredit=selectedDebitAccountHeadId.value;
        data.itemgroupid=selectedCreditAccountHeadId.value;
        var fdata = { ...data, ...globalValue };
        console.log(fdata);
         await instance.post('fsm_transactiontype/createupdate', JSON.stringify(fdata))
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
                                <label className="col-md-3  control-label required">Name :</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="name" placeholder="Enter Transaction Type Name" ref={register} />
                                    {errors.name && <span style={{ color: "hotpink" }}>{errors.name.message}</span>}
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Bangla Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="bnname" placeholder="Enter Transaction Type Bangla Name" ref={register} />
                                </div>
                            </div>
              
                            <div className="row form-group" >
                                <label className="col-md-3  control-label">Stock Type:</label>
                                <div className="col-md-8">
                                <Controller
                                    control={control}
                                    name="serialno"
                                    defaultValue={1}
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={transactiontypeGroupData ? transactiontypeGroupData : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedTransactionTypeGroup({ label: val.label, value: val.value})); }}
                                        value={{ label: selectedTransactionTypeGroup.label ? selectedTransactionTypeGroup.label : "", value: selectedTransactionTypeGroup.value ? selectedTransactionTypeGroup.value : ""}}
                                        />
                                    )}
                                    />
                                </div>
                            </div>
                            
                                 <div className="row form-group" >
                                <label className="col-md-3  control-label">Debit Account:</label>
                                <div className="col-md-8">
                                <Controller
                                    control={control}
                                    name="debitorcredit"
                                    defaultValue={1}
                                    render={({ onChange }) => (
                                        <Select
                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                        options={accountHeadData ? accountHeadData : []}
                                        onChange={(val) => { onChange((val.value, val.label), setSelectedDebitAccountHeadId({  value: val.value, label: val.label})); }}
                                        value={{ label: selectedDebitAccountHeadId.label ? selectedDebitAccountHeadId.label : "", value: selectedDebitAccountHeadId.value ? selectedDebitAccountHeadId.value : ""}}
                                        />
                                    )}
                                    />
                                </div>
                            </div>

                            <div className="row form-group" >
                                    <label className="col-md-3  control-label">Credit Account:</label>
                                    <div className="col-md-8">
                                    <Controller
                                    control={control}
                                    name="itemgroupid"
                                    defaultValue={1}
                                    render={({ onChange }) => (
                                    <Select
                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                    options={accountHeadData ? accountHeadData : []}
                                    onChange={(val) => { onChange((val.value, val.label), setSelectedCreditAccountHeadId({  value: val.value, label: val.label})); }}
                                    value={{ label: selectedCreditAccountHeadId.label ? selectedCreditAccountHeadId.label : "", value: selectedCreditAccountHeadId.value ? selectedCreditAccountHeadId.value : ""}}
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

export default CreateTransactionType
