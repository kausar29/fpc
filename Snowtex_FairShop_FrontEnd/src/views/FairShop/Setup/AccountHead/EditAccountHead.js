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


function EditAccountHead() {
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
        serialno:0,  
        name: '',
        bnname:'',
        code: '',
        parentid:0,        
        hierarchyid:0,        
        debitorcredit:0,     
        includingemployee: false
    }
    const [editdata, seteditdata] = useState(initialValue);

    const [parentData,setParentData]=useState([]);
    const [selectedParent, setSelectedParent] = useState({ value: 0, label: ""});
    const [checkbox, setcheckbox] = useState(false);
    
    const [hierarchyData,setHierarchyData]=useState([]);
    const [selectedHierarchy, setSelectedHierarchy] = useState({ value: 0, label: ""});
    
    
    const [debitOrCreditData, setDebitOrCreditData]=useState([]);
    const [selectedDebitOrCredit, setSelectedDebitOrCredit] = useState({ value: 0, label: ""});
   
    

    useEffect(() => {
        let left =$(document).scrollLeft();
        let top =$(document).scrollTop(); 
        
            loadParentOptions();
            loadHierarchyOptions();
            loadDebitOrCreditOptions();
            GetByID();
            

        $(document).scrollLeft(left);
        $(document).scrollTop(top);
    }, []);

    function onChange(e) {
        // console.log(`checked = ${e.target.checked}`);
        setcheckbox(e.target.checked);
    }

    const GetByID = async () => {
        const result = await instance.post(`fsm_accounthead/getbyid/${Id}`);
        debugger;
        seteditdata(result.data.res);
        setSelectedParent({value:result.data.res.parentid,label:result.data.res.parentname});
        setSelectedDebitOrCredit({value:result.data.res.debitorcredit,label:result.data.res.calculatedoperatorname});

        setSelectedHierarchy({value:result.data.res.hierarchyid,label:result.data.res.powername});
        setcheckbox(result.data.res.includingemployee);
    };
    
    const loadParentOptions = () => {
        //debugger
         instance
          .post(`common/getdropdownfsmaccounthead`)
          .then((res) => {
            setParentData(res.data.res);
           // console.log(res.data.res);
          });
      };

      
      const loadDebitOrCreditOptions = () => {
        //  debugger
           instance
            .post(`common/getdropdowndebitorcredit/0`)
            .then((res) => {
              setDebitOrCreditData(res.data.res);
           //  console.log(res.data.res);
            });
        };

          const loadHierarchyOptions = () => {
            //debugger
             instance
              .post(`common/getdropdownfsmgroupwisehierarchy/account head`)
              .then((res) => {
                setHierarchyData(res.data.res);
               // console.log(res.data.res);
              });
          };

         
          const schema = Yup.object().shape({
            id: Yup.string(),   
            serialno:Yup.string(),        
            name: Yup.string().required('Item Name is required'),
            bnname:Yup.string(),
            code: Yup.string().required('Item Code is required'),
            parentid:0,        
            hierarchyid:Yup.string().required('Hierarchy is required'),        
            debitorcredit:0,     
            includingemployee: Yup.bool()
         });

         const { register,control, handleSubmit, errors, reset } = useForm({  resolver: yupResolver(schema) });

         const onSubmit = async (data) => {
            
        data.active = 1;
        data.ssogno=0;
        data.hierarchyid=selectedHierarchy.value;
        data.parentid=selectedParent.value;
        data.debitorcredit=selectedDebitOrCredit.value;
        data.includingemployee=checkbox;
            var fdata = { ...data, ...globalValue };
            //console.log(fdata);
            await instance.post('fsm_accounthead/createupdate', JSON.stringify(fdata))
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
                                        <label className="col-md-3  control-label">Power Number:</label>
                                        <div className="col-md-8 ">
                                            <input type="number" style={inputStyle} name="serialno" defaultValue={editdata.serialno} placeholder="Enter Power Number" ref={register} />
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required">Code:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="code" defaultValue={editdata.code} placeholder="Enter Account Code" ref={register} />
                                            {errors.code && <span style={{ color: "hotpink" }}>{errors.code.message}</span>}
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required">Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="name" defaultValue={editdata.name} placeholder="Enter Account Name" ref={register} />
                                            {errors.name && <span style={{ color: "hotpink" }}>{errors.name.message}</span>}
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label"> Bangla Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="bnname" defaultValue={editdata.bnname} placeholder="Enter Account Bangla Name" ref={register} />
                                        </div>
                                    </div>
                    
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Under Account Head:</label>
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
                                        <label className="col-md-3  control-label">Account Type:</label>
                                        <div className="col-md-8">
                                        <Controller
                                            control={control}
                                            name="hierarchyid"
                                            defaultValue={editdata.hierarchyid}
                                            render={({ onChange }) => (
                                                <Select
                                                styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                options={hierarchyData ? hierarchyData : []}
                                                onChange={(val) => { onChange((val.value, val.label), setSelectedHierarchy({ label: val.label, value: val.value})); }}
                                                value={{ label: selectedHierarchy.label ? selectedHierarchy.label : "", value: selectedHierarchy.value ? selectedHierarchy.value : ""}}
                                                />
                                            )}
                                            rules={{ required: "Please Select" }}
                                            />
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label">Select Ledger Type:</label>
                                        <div className="col-md-8">
                                        <Controller
                                            control={control}
                                            name="debitorcredit"
                                            defaultValue={editdata.debitorcredit}
                                            render={({ onChange }) => (
                                                <Select
                                                styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                                                options={debitOrCreditData ? debitOrCreditData : []}
                                                onChange={(val) => { onChange((val.value, val.label), setSelectedDebitOrCredit({ label: val.label, value: val.value})); }}
                                                value={{ label: selectedDebitOrCredit.label ? selectedDebitOrCredit.label : "", value: selectedDebitOrCredit.value ? selectedDebitOrCredit.value : ""}}
                                                />
                                            )}
                                            rules={{ required: "Please Select" }}
                                            />
                                        </div>
                                    </div>
                                    <div className="row form-group">
                                        <div className="col-md-3 "></div>
                                        <div className="col-md-8 ">
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    name="includingemployee"
                                                    onChange={onChange}
                                                    defaultChecked={editdata.includingemployee}
                                                    ref={register}
                                                    style={{ marginRight: "10px" }}
                                                />{" "}
                                            Is Including Employee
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

export default EditAccountHead
