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
 
function EditTransactionType() {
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
        serialno:0
    }

    const [editdata, seteditdata] = useState(initialValue);
    const [transactiontypeGroupData,setTransactionTypeGroupData]=useState([]);
    const [selectedTransactionTypeGroup, setSelectedTransactionTypeGroup] = useState({ value: 0, label: ""});

    const [accountHeadData,setAccountHeadData]=useState([]);
    const [selectedDebitAccountHeadId, setSelectedDebitAccountHeadId] = useState({ value: 0, label: ""});
    const [selectedCreditAccountHeadId, setSelectedCreditAccountHeadId] = useState({ value: 0, label: ""});

    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 
        
            GetByID();
            loadTransactionTypeGroupOptions();
            loadAccountAssignData();

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, []);

    const GetByID = async () => {
        const result = await instance.post(`fsm_transactiontype/getbyid/${Id}`);
        seteditdata(result.data.res);
        setSelectedTransactionTypeGroup({value:result.data.res.serialno,label:result.data.res.code});

        setSelectedDebitAccountHeadId({value:result.data.res.debitorcredit,label:result.data.res.itemspecification});
        setSelectedCreditAccountHeadId({value:result.data.res.itemgroupid,label:result.data.res.itemgroupname});
    };
    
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
      
    
  const { register,control, handleSubmit, errors, reset } = useForm({ resolver: yupResolver(schema)});

    const onSubmit = async (data) => {
        
        data.active = 1;
        data.ssogno=0;
        data.serialno=selectedTransactionTypeGroup.value;
        data.debitorcredit=selectedDebitAccountHeadId.value;
        data.itemgroupid=selectedCreditAccountHeadId.value;
        var fdata = { ...data, ...globalValue };
        console.log(fdata);
        await instance.post('fsm_transactiontype/createupdate', JSON.stringify(fdata))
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
                                        <label className="col-md-3  control-label required"  >Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="name" defaultValue={editdata.name} placeholder="Transaction Type Name" ref={register} />
                                            {errors.name && <span style={{ color: "hotpink" }}>{errors.name.message}</span>}
                                        </div>
                                    </div>
                                    
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Bangla Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="bnname" defaultValue={editdata.bnname}  placeholder="Transaction Type Bangla Name" ref={register} />
                                        </div>
                                    </div>
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Stock Type:</label>
                                        <div className="col-md-8">
                                        <Controller
                                            control={control}
                                            name="serialno"
                                            defaultValue={editdata.serialno}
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

export default EditTransactionType
